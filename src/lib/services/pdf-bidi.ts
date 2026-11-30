// Visual ordering of mixed right-to-left and left-to-right text, for drawing
// into PDFs.
//
// pdf-lib puts glyphs on the page in the order of the string it is given and
// leaves the direction to the caller. A Hebrew name drawn from its logical
// (typed) order comes out back to front, and "Name: ישראל 2026" comes out with
// its pieces in the wrong order. This file turns a logical string into the
// string to draw, left to right on the page.
//
// It follows the Unicode Bidirectional Algorithm (UAX #9) for one line of
// text with no explicit embeddings: weak types (rules W1-W7), neutrals
// (N1-N2), implicit levels (I1-I2), reordering (L2) and mirrored brackets
// (L4). Arabic letters are ordered as right-to-left text, but nothing here
// shapes them: they need joined forms, which the bundled fonts do not draw.

type BidiClass = "CS" | "EN" | "ES" | "ET" | "L" | "ON" | "R" | "WS";

/**
 * A piece of a line, drawn in one go. Pieces are listed from left to right on
 * the page. The text of a right-to-left piece is in reading order, because
 * fontkit, which lays out each string pdf-lib draws, puts the glyphs of a
 * Hebrew string in right-to-left order itself. Any other piece is already in
 * the order it is drawn.
 */
export type VisualSegment = {
  rtl: boolean;
  text: string;
};

export type VisualText = {
  /** True when the paragraph reads right to left: its first strong letter is Hebrew or Arabic. */
  rtl: boolean;
  /** The pieces to draw, left to right. */
  segments: VisualSegment[];
  /** The whole line, left to right, with every character in the place it appears on the page. */
  text: string;
};

const MIRRORED: Readonly<Record<string, string>> = {
  "(": ")",
  ")": "(",
  "<": ">",
  ">": "<",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "«": "»",
  "»": "«",
};

const MARK = /^\p{M}$/u;
const DECIMAL_DIGIT = /^\p{Nd}$/u;
const CURRENCY = /^\p{Sc}$/u;
const LETTER_OR_NUMBER = /^[\p{L}\p{N}]$/u;

export function isRightToLeftCodePoint(codePoint: number): boolean {
  return (
    (codePoint >= 0x0590 && codePoint <= 0x08ff) ||
    codePoint === 0x200f ||
    (codePoint >= 0xfb1d && codePoint <= 0xfdff) ||
    (codePoint >= 0xfe70 && codePoint <= 0xfeff)
  );
}

/** True when the text has a Hebrew or Arabic character in it. */
export function hasRightToLeftText(value: string): boolean {
  for (const character of value) {
    if (isRightToLeftCodePoint(character.codePointAt(0)!)) {
      return true;
    }
  }

  return false;
}

function classify(character: string): BidiClass {
  const codePoint = character.codePointAt(0)!;

  if (isRightToLeftCodePoint(codePoint)) {
    return "R";
  }

  if (DECIMAL_DIGIT.test(character)) {
    return "EN";
  }

  if (character === "+" || character === "-") {
    return "ES";
  }

  if (
    character === "," ||
    character === "." ||
    character === "/" ||
    character === ":"
  ) {
    return "CS";
  }

  if (
    character === "#" ||
    character === "%" ||
    character === "°" ||
    character === "‰" ||
    CURRENCY.test(character)
  ) {
    return "ET";
  }

  if (character === " ") {
    return "WS";
  }

  return LETTER_OR_NUMBER.test(character) ? "L" : "ON";
}

/** A character with the combining marks that follow it. They stay together. */
function toClusters(value: string): string[] {
  const clusters: string[] = [];

  for (const character of value) {
    if (MARK.test(character) && clusters.length > 0) {
      clusters[clusters.length - 1] += character;
    } else {
      clusters.push(character);
    }
  }

  return clusters;
}

const BRACKET_PAIRS: Readonly<Record<string, string>> = {
  "(": ")",
  "[": "]",
  "{": "}",
  "«": "»",
};

/** Matching bracket pairs, as indexes of clusters, in the order they open. */
function pairBrackets(clusters: readonly string[]): [number, number][] {
  const pairs: [number, number][] = [];
  const stack: { closing: string; index: number }[] = [];

  clusters.forEach((cluster, index) => {
    const character = cluster[0]!;
    const closing = BRACKET_PAIRS[character];

    if (closing) {
      stack.push({ closing, index });

      return;
    }

    const match = stack.map((entry) => entry.closing).lastIndexOf(character);

    if (match !== -1) {
      pairs.push([stack[match]!.index, index]);
      stack.length = match;
    }
  });

  return pairs.sort((left, right) => left[0] - right[0]);
}

function isNeutral(type: BidiClass): boolean {
  return type === "WS" || type === "ON";
}

/** For the neutral rules, a number counts as right-to-left text. */
function strongDirection(type: BidiClass): "L" | "R" | null {
  if (type === "L") return "L";
  if (type === "R" || type === "EN") return "R";

  return null;
}

/**
 * Puts one line of text in the order it is drawn, left to right.
 *
 * `baseDirection` is the paragraph's direction. Unset, it is the direction
 * of the first strong letter, so a line that begins "Name:" is left to right
 * and one that begins with Hebrew is right to left.
 */
export function toVisualOrder(
  value: string,
  baseDirection?: "ltr" | "rtl",
): VisualText {
  if (!hasRightToLeftText(value) && baseDirection !== "rtl") {
    return { rtl: false, segments: [{ rtl: false, text: value }], text: value };
  }

  const clusters = toClusters(value);
  const classes = clusters.map((cluster) =>
    classify(String.fromCodePoint(cluster.codePointAt(0)!)),
  );
  const types = [...classes];
  const firstStrong = types.find((type) => type === "L" || type === "R");
  const paragraphLevel =
    (baseDirection ?? (firstStrong === "R" ? "rtl" : "ltr")) === "rtl" ? 1 : 0;
  const embedding: "L" | "R" = paragraphLevel === 1 ? "R" : "L";

  // W4: one separator between two numbers belongs to the number.
  for (let index = 1; index < types.length - 1; index += 1) {
    const type = types[index]!;

    if (
      (type === "ES" || type === "CS") &&
      types[index - 1] === "EN" &&
      types[index + 1] === "EN"
    ) {
      types[index] = "EN";
    }
  }

  // W5: terminators next to a number belong to the number.
  for (let index = 0; index < types.length; index += 1) {
    if (types[index] !== "ET") continue;

    let end = index;

    while (end < types.length && types[end] === "ET") end += 1;

    if (types[index - 1] === "EN" || types[end] === "EN") {
      types.fill("EN", index, end);
    }

    index = end - 1;
  }

  // W6: the rest of the weak separators are neutral.
  for (let index = 0; index < types.length; index += 1) {
    const type = types[index]!;

    if (type === "ES" || type === "ET" || type === "CS") {
      types[index] = "ON";
    }
  }

  // W7: a number that follows left-to-right text is left-to-right text.
  let lastStrong: "L" | "R" = embedding;

  for (let index = 0; index < types.length; index += 1) {
    const type = types[index]!;

    if (type === "L" || type === "R") {
      lastStrong = type;
    } else if (type === "EN" && lastStrong === "L") {
      types[index] = "L";
    }
  }

  // N0: a pair of brackets takes the direction of the text inside it, so
  // "(2026)" after Hebrew stays together instead of splitting around it.
  for (const [open, close] of pairBrackets(clusters)) {
    let hasEmbedding = false;
    let hasOpposite = false;

    for (let index = open + 1; index < close; index += 1) {
      const direction = strongDirection(types[index]!);

      if (direction === embedding) hasEmbedding = true;
      else if (direction) hasOpposite = true;
    }

    let resolved: "L" | "R" | null = null;

    if (hasEmbedding) {
      resolved = embedding;
    } else if (hasOpposite) {
      let before: "L" | "R" = embedding;

      for (let index = open - 1; index >= 0; index -= 1) {
        const direction = strongDirection(types[index]!);

        if (direction) {
          before = direction;
          break;
        }
      }

      resolved = before === embedding ? embedding : before;
    }

    if (resolved) {
      types[open] = resolved;
      types[close] = resolved;
    }
  }

  // N1 and N2: neutrals take the direction of the text around them, or the
  // paragraph's when that text disagrees.
  for (let index = 0; index < types.length; index += 1) {
    if (!isNeutral(types[index]!)) continue;

    let end = index;

    while (end < types.length && isNeutral(types[end]!)) end += 1;

    const before =
      index === 0
        ? embedding
        : (strongDirection(types[index - 1]!) ?? embedding);
    const after =
      end === types.length
        ? embedding
        : (strongDirection(types[end]!) ?? embedding);
    const resolved = before === after ? before : embedding;

    types.fill(resolved, index, end);
    index = end - 1;
  }

  // I1 and I2: the level of each character.
  const levels = types.map((type) => {
    if (paragraphLevel === 0) {
      return type === "R" ? 1 : type === "EN" ? 2 : 0;
    }

    return type === "R" ? 1 : 2;
  });

  // L2: from the deepest level down to the lowest odd one, reverse each run
  // that is at least that deep.
  const order = clusters.map((_, index) => index);
  const deepest = Math.max(0, ...levels);
  const lowestOdd = levels.reduce(
    (lowest, level) => (level % 2 === 1 ? Math.min(lowest, level) : lowest),
    Infinity,
  );

  for (let level = deepest; level >= lowestOdd; level -= 1) {
    for (let index = 0; index < order.length; index += 1) {
      if (levels[order[index]!]! < level) continue;

      let end = index;

      while (end < order.length && levels[order[end]!]! >= level) end += 1;

      const reversed = order.slice(index, end).reverse();

      order.splice(index, reversed.length, ...reversed);
      index = end - 1;
    }
  }

  // L4: brackets in right-to-left text face the other way.
  const drawn = order.map((index) => {
    const cluster = clusters[index]!;
    const mirrored = levels[index]! % 2 === 1 ? MIRRORED[cluster[0]!] : null;

    return mirrored ? mirrored + cluster.slice(1) : cluster;
  });

  // A run at an odd level is right-to-left text. It goes out in reading
  // order, for fontkit to turn, when it has a Hebrew or Arabic letter in it.
  const segments: VisualSegment[] = [];
  let pending: { clusters: string[]; hasLetter: boolean; rtl: boolean } | null =
    null;

  const flush = () => {
    if (!pending) return;

    const rtl = pending.rtl && pending.hasLetter;

    segments.push({
      rtl,
      text: (rtl ? pending.clusters.reverse() : pending.clusters).join(""),
    });
    pending = null;
  };

  order.forEach((index, position) => {
    const rtl = levels[index]! === 1;

    if (pending && pending.rtl !== rtl) flush();

    pending ??= { clusters: [], hasLetter: false, rtl };
    pending.clusters.push(drawn[position]!);
    pending.hasLetter ||= classes[index] === "R";
  });
  flush();

  return { rtl: paragraphLevel === 1, segments, text: drawn.join("") };
}
