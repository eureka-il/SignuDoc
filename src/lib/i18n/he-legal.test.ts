import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

import {
  buildElectronicRecordsDisclosure,
  builtInDisclosureVersion,
  consentStatement,
  getDisclosureVersion,
  standardDisclosureTemplate,
} from "../electronic-records-disclosure.ts";
import { HE_LEGAL } from "./he-legal.ts";

const HEBREW_LETTERS = /[א-ת]/;

function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();
}

test("every Hebrew legal string keeps the placeholders of its English source", () => {
  for (const [english, hebrew] of Object.entries(HE_LEGAL)) {
    assert.deepEqual(
      placeholders(hebrew),
      placeholders(english),
      `placeholders differ for: ${english}`,
    );
    assert.ok(hebrew.trim().length > 0, `empty translation for: ${english}`);
  }
});

test("the Hebrew built-in disclosure has the same sections as the English one", () => {
  const party = { contactAddress: "help@acme.com", senderName: "Acme" };
  const english = buildElectronicRecordsDisclosure(party, "en");
  const hebrew = buildElectronicRecordsDisclosure(party, "he");

  assert.equal(hebrew.length, english.length);

  for (const [index, section] of hebrew.entries()) {
    assert.match(section.heading, HEBREW_LETTERS);
    assert.match(section.text, HEBREW_LETTERS);
    // Who is asking and who to write to are filled in, in both languages.
    assert.equal(
      section.text.includes("Acme"),
      english[index]!.text.includes("Acme"),
    );
    assert.equal(section.text.includes("{"), false);
  }

  assert.match(hebrew[1]!.text, /Acme בכתובת help@acme\.com/);
  assert.match(consentStatement("he"), HEBREW_LETTERS);
  assert.doesNotMatch(consentStatement("en"), HEBREW_LETTERS);
});

test("the Hebrew words have their own version, and the English version is unchanged", () => {
  assert.equal(builtInDisclosureVersion("en"), "2026-11-13");
  assert.equal(builtInDisclosureVersion("he"), "2026-11-30-he");
  // The consent request allows a version of up to 40 characters.
  assert.ok(builtInDisclosureVersion("he").length <= 40);
  // A custom text is named by its words, whatever the language.
  assert.match(getDisclosureVersion("הסכמה לחתימה"), /^custom-[0-9a-f]{12}$/);
});

test("the Hebrew standard template keeps {sender}, {contact} and the heading mark", () => {
  const template = standardDisclosureTemplate("he");

  assert.match(template, HEBREW_LETTERS);
  assert.match(template, /^## /);
  assert.ok(template.includes("{sender}"));
  assert.ok(template.includes("{contact}"));
});

// The other texts read the install's language when the module is loaded, so
// they are checked in a process started with Hebrew switched on.
test("the notice, the contact lines and the lists come out in Hebrew", () => {
  const script = `
    const { buildSignerPrivacyNotice } = await import("./src/lib/signer-privacy.ts");
    const { buildLegalContactParts, formatLegalInlineParts, publicLegalLinks } = await import("./src/lib/legal.ts");
    const { US_EXCLUDED_DOCUMENTS, WHAT_IT_IS, PERMITTED_USE_VERSION } = await import("./src/lib/permitted-uses.ts");
    const { CUSTOM_DISCLOSURE_NOTICE, CUSTOM_DISCLOSURE_NOTICE_VERSION } = await import("./src/lib/consent-disclosure-notice.ts");
    const { ELECTRONIC_RECORDS_DISCLOSURE_VERSION, CONSENT_STATEMENT } = await import("./src/lib/electronic-records-disclosure.ts");
    const notice = buildSignerPrivacyNotice(
      { organizationName: "Acme", retentionDays: 30, supportAddress: "help@acme.com" },
      { VERCEL: "1" },
    );
    console.log(JSON.stringify({
      contact: formatLegalInlineParts(buildLegalContactParts("terms_contact", null)),
      contactWithEmail: formatLegalInlineParts(buildLegalContactParts("privacy_contact", "help@acme.com")),
      label: publicLegalLinks[0].longLabel,
      list: US_EXCLUDED_DOCUMENTS[0],
      heading: WHAT_IT_IS.heading,
      permitted: PERMITTED_USE_VERSION,
      noticeTitle: CUSTOM_DISCLOSURE_NOTICE.title,
      noticeVersion: CUSTOM_DISCLOSURE_NOTICE_VERSION,
      version: ELECTRONIC_RECORDS_DISCLOSURE_VERSION,
      statement: CONSENT_STATEMENT,
      description: notice.description,
      processors: notice.processors,
      retention: notice.retention,
      rights: notice.rights,
    }));
  `;
  const output = execFileSync(
    process.execPath,
    [
      "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON",
      "--input-type=module",
      "-e",
      script,
    ],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: { ...process.env, NEXT_PUBLIC_APP_LOCALE: "he" },
    },
  );
  const result = JSON.parse(output) as Record<string, string>;

  for (const [name, value] of Object.entries(result)) {
    if (
      name === "permitted" ||
      name === "noticeVersion" ||
      name === "version"
    ) {
      assert.match(value, /-he$/, `${name} should name the Hebrew words`);
      continue;
    }

    assert.match(value, HEBREW_LETTERS, `${name} is not Hebrew: ${value}`);
    assert.equal(value.includes("{"), false, `${name} has an unfilled hole`);
  }

  assert.match(result.processors!, /Vercel/);
  assert.match(result.retention!, /30/);
  assert.equal(
    result.contact,
    "שאלות על תנאים אלה ניתן לשלוח דרך עמוד יצירת קשר.",
  );
  assert.equal(
    result.contactWithEmail,
    "שאלות, בקשות ותלונות בנושא פרטיות ניתן לשלוח אל help@acme.com או דרך עמוד יצירת קשר.",
  );
});
