import { escapeHtml } from "../utils/html.ts";
import { HE } from "./he.ts";
import { HE_LEGAL } from "./he-legal.ts";
import { HE_UI } from "./he-ui.ts";

/**
 * A small string layer. Source strings are written in English and looked up
 * in the Hebrew table; a string with no entry is shown as written, so a
 * missing translation never breaks a screen.
 *
 * The language is one setting for the whole install:
 * NEXT_PUBLIC_APP_LOCALE=he (the default) or en. It is read at build time on
 * the client and at run time on the server.
 */
export type Locale = "en" | "he";

/** Every Hebrew string. The general table wins where both have a key. */
const HEBREW: Readonly<Record<string, string>> = {
  ...HE_LEGAL,
  ...HE_UI,
  ...HE,
};

export function resolveLocale(value: string | undefined): Locale {
  return value?.trim().toLowerCase() === "en" ? "en" : "he";
}

export const LOCALE: Locale = resolveLocale(process.env.NEXT_PUBLIC_APP_LOCALE);

export const DIRECTION: "ltr" | "rtl" = LOCALE === "he" ? "rtl" : "ltr";

export type Params = Record<string, number | string>;

function fill(template: string, params?: Params): string {
  return params
    ? template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match,
      )
    : template;
}

/**
 * Translates a string. `{name}` placeholders are filled from `params` in
 * both languages, so the order of words can differ between them.
 */
export function tr(english: string, params?: Params): string {
  return fill(LOCALE === "he" ? (HEBREW[english] ?? english) : english, params);
}

/** `tr` for a fixed locale, for code that is tested in both languages. */
export function trFor(
  locale: Locale,
  english: string,
  params?: Params,
): string {
  return fill(locale === "he" ? (HEBREW[english] ?? english) : english, params);
}

/**
 * `tr` for HTML: the translated text is trusted markup, the values filled
 * into it are escaped.
 */
export function trHtml(english: string, params?: Params): string {
  return tr(
    english,
    params &&
      Object.fromEntries(
        Object.entries(params).map(([name, value]) => [
          name,
          escapeHtml(String(value)),
        ]),
      ),
  );
}
