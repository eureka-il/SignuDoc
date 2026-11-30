import { tr } from "./i18n/index.ts";

export const PUBLIC_COPYRIGHT_YEAR = 2026;

export const publicLegalLinks = [
  {
    href: "/terms",
    longLabel: tr("Terms of Service"),
    shortLabel: tr("Terms"),
  },
  {
    href: "/privacy",
    longLabel: tr("Privacy Policy"),
    shortLabel: tr("Privacy"),
  },
  {
    href: "/contact",
    longLabel: tr("Contact"),
    shortLabel: tr("Contact"),
  },
] as const;

export const publicFooterLinks = [
  publicLegalLinks[0],
  publicLegalLinks[1],
  {
    href: "/accessibility",
    longLabel: tr("Accessibility Statement"),
    shortLabel: tr("Accessibility"),
  },
  publicLegalLinks[2],
] as const;

export type PublicSupportLink = {
  /** The bare email address shown in text, e.g. "support@example.com". */
  address: string;
  /** The `mailto:` target, stripped of any RFC 5322 display name. */
  href: string;
};

export type LegalInlinePart =
  | { text: string; type: "text" }
  | { address: string; href: string; type: "email" }
  | { href: "/contact"; label: string; type: "contact" };

export type LegalContactPassage =
  | "accessibility_assistance"
  | "accessibility_feedback"
  | "privacy_contact"
  | "privacy_rights"
  | "terms_closure"
  | "terms_contact";

const CONTACT_PAGE_LINK: LegalInlinePart = {
  href: "/contact",
  label: tr("Contact"),
  type: "contact",
};

/**
 * Turns a configured support address (bare email or "Name <email>") into a
 * safe display string and `mailto:` href, or null when unset or invalid.
 */
export function buildPublicSupportLink(
  supportAddress: string | null | undefined,
): PublicSupportLink | null {
  const trimmed = supportAddress?.trim();

  if (!trimmed) {
    return null;
  }

  const angleMatch = /<([^<>]+)>\s*$/.exec(trimmed);
  const bareAddress = (angleMatch?.[1] ?? trimmed).trim();

  if (!bareAddress || !bareAddress.includes("@") || /\s/.test(bareAddress)) {
    return null;
  }

  return {
    address: bareAddress,
    href: `mailto:${bareAddress}`,
  };
}

/**
 * Builds the contact sentences for the hosted legal pages. When no support
 * address is configured yet (for example on a fresh hosted install before
 * setup finishes), every passage points to the Contact page instead of
 * failing or rendering a broken mailto link.
 */
export function buildLegalContactParts(
  passage: LegalContactPassage,
  supportAddress: string | null | undefined,
): LegalInlinePart[] {
  const email = buildPublicSupportLink(supportAddress);
  const emailPart: LegalInlinePart | null = email
    ? { address: email.address, href: email.href, type: "email" }
    : null;

  switch (passage) {
    case "privacy_rights":
      return emailPart
        ? [
            {
              text: tr(
                "To request access, correction, deletion, or account closure, email ",
              ),
              type: "text",
            },
            emailPart,
            {
              text: tr(
                " or use the in-app account-closure request flow when available.",
              ),
              type: "text",
            },
          ]
        : [
            {
              text: tr(
                "To request access, correction, deletion, or account closure, submit a request through the ",
              ),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            {
              text: tr(
                " page or use the in-app account-closure request flow when available.",
              ),
              type: "text",
            },
          ];

    case "privacy_contact":
      return emailPart
        ? [
            {
              text: tr(
                "Privacy questions, requests, and complaints may be sent to ",
              ),
              type: "text",
            },
            emailPart,
            { text: tr(" or through the "), type: "text" },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ]
        : [
            {
              text: tr(
                "Privacy questions, requests, and complaints may be sent through the ",
              ),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ];

    case "terms_closure":
      return emailPart
        ? [
            {
              text: tr(
                "Account-closure requests may be submitted through the settings page or by contacting ",
              ),
              type: "text",
            },
            emailPart,
            { text: tr("."), type: "text" },
          ]
        : [
            {
              text: tr(
                "Account-closure requests may be submitted through the settings page or through the ",
              ),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ];

    case "terms_contact":
      return emailPart
        ? [
            {
              text: tr("Questions about these Terms may be sent to "),
              type: "text",
            },
            emailPart,
            { text: tr(" or through the "), type: "text" },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ]
        : [
            {
              text: tr("Questions about these Terms may be sent through the "),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ];

    case "accessibility_assistance":
      return emailPart
        ? [
            {
              text: tr(
                "If you need help creating, sending, reviewing, or signing a document, email ",
              ),
              type: "text",
            },
            emailPart,
            { text: tr("."), type: "text" },
          ]
        : [
            {
              text: tr(
                "If you need help creating, sending, reviewing, or signing a document, reach out through the ",
              ),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ];

    case "accessibility_feedback":
      return emailPart
        ? [
            {
              text: tr(
                "Accessibility feedback helps us prioritize the right fixes. If you find a barrier, email ",
              ),
              type: "text",
            },
            emailPart,
            { text: tr(" or use the "), type: "text" },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ]
        : [
            {
              text: tr(
                "Accessibility feedback helps us prioritize the right fixes. If you find a barrier, use the ",
              ),
              type: "text",
            },
            CONTACT_PAGE_LINK,
            { text: tr(" page."), type: "text" },
          ];
  }
}

export function formatLegalInlineParts(
  parts: readonly LegalInlinePart[],
): string {
  return parts
    .map((part) => {
      switch (part.type) {
        case "text":
          return part.text;
        case "email":
          return part.address;
        case "contact":
          return part.label;
      }
    })
    .join("");
}
