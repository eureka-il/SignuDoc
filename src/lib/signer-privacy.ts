import { tr } from "./i18n/index.ts";
import { buildPublicSupportLink, type PublicSupportLink } from "./legal.ts";
import {
  hasBlobCredentials,
  resolveStorageDriver,
  type StorageDriver,
} from "./services/storage/driver.ts";
import type { ResolvedSettings } from "./settings.ts";
import { isHostedMode, readEnv, type EnvSource } from "./utils/env.ts";

// Built-in GDPR Article 13 notice for signers on a non-hosted install when
// the organization has not linked its own privacy policy. The processor copy
// follows the instance's actual hosting and file storage instead of assuming
// every install runs on Vercel and Vercel Blob.
//
// LEGAL REVIEW NEEDED: the Hebrew wording (i18n/he-legal.ts) is a translation
// that no lawyer has approved. The notice is written around the GDPR; an
// Israeli install should have an Israeli lawyer adapt it to the Privacy
// Protection Law, 5741-1981, or link its own policy under Settings.

function defaultOrganizationSubject(): string {
  return tr("The organization that runs this site");
}

function defaultOrganizationObject(): string {
  return tr("the organization that runs this site");
}

function eeaTransferClause(): string {
  return tr(
    "where information leaves the European Economic Area, it is protected by the EU-US Data Privacy Framework or by standard contractual clauses.",
  );
}

export type SignerPrivacyHosting = "self-hosted" | "vercel";

export type SignerPrivacyDeployment = {
  hosting: SignerPrivacyHosting;
  storage: StorageDriver;
};

export type SignerPrivacySettings = Pick<
  ResolvedSettings,
  | "hosted"
  | "organizationName"
  | "privacyUrl"
  | "retentionDays"
  | "supportAddress"
>;

export type SignerPrivacyNotice = {
  contact: PublicSupportLink | null;
  deployment: SignerPrivacyDeployment;
  description: string;
  organizationObject: string;
  organizationSubject: string;
  processors: string;
  retention: string;
  rights: string;
};

export type SignerPrivacyPageResolution =
  | { destination: string; kind: "redirect" }
  | { kind: "notice"; notice: SignerPrivacyNotice };

function resolveStorageForNotice(
  env: EnvSource,
  onVercel: boolean,
): StorageDriver {
  try {
    return resolveStorageDriver(env);
  } catch {
    // An unrecognized STORAGE_DRIVER should not stop the privacy notice from
    // rendering; fall back to the same detection rule as driver.ts.
    return hasBlobCredentials(env) || onVercel ? "blob" : "local";
  }
}

/** How this deployment hosts the app and stores uploaded documents. */
export function resolveSignerPrivacyDeployment(
  env: EnvSource = process.env,
): SignerPrivacyDeployment {
  const onVercel = readEnv(env, "VERCEL") === "1";

  return {
    hosting: onVercel ? "vercel" : "self-hosted",
    storage: resolveStorageForNotice(env, onVercel),
  };
}

/**
 * The "Who else handles it" paragraph for the built-in signer privacy notice,
 * naming Vercel and Vercel Blob only when this deployment actually uses them.
 */
export function buildSignerPrivacyProcessorsText(
  organizationName: string | null | undefined,
  deployment: SignerPrivacyDeployment,
): string {
  const namedOrganization = organizationName?.trim() || null;
  const organizationObject = namedOrganization ?? defaultOrganizationObject();
  const intro = tr(
    "The other parties to the document see your name, email and signature.",
  );
  const transfer = eeaTransferClause();

  if (deployment.hosting === "vercel") {
    const storage =
      deployment.storage === "blob"
        ? tr("file storage (Vercel Blob)")
        : tr("the site's configured file storage");

    return tr(
      "{intro} The services that run this site process it for {organization}: the hosting provider (Vercel), the database provider (such as Neon), {storage} and the email provider (Resend). Some are based in the United States; {transfer}",
      {
        intro,
        organization: organizationObject,
        storage,
        transfer,
      },
    );
  }

  const host = namedOrganization
    ? tr("{name} hosts this site", { name: namedOrganization })
    : tr("{subject} hosts it", { subject: defaultOrganizationSubject() });
  const target = namedOrganization
    ? tr("for {name}", { name: namedOrganization })
    : tr("for it");

  if (deployment.storage === "blob") {
    return tr(
      "{intro} {host} alongside its database. Any hosting or database provider it uses, file storage (Vercel Blob) and the email provider (Resend) process your information {target}. Some are based in the United States; {transfer}",
      { host, intro, target, transfer },
    );
  }

  return tr(
    "{intro} {host} and stores documents on its own storage alongside its database. Any hosting or database provider it uses, and the email provider (Resend) when emails are sent, process your information {target}. {transfer}",
    {
      host,
      intro,
      target,
      transfer: tr(
        "Where any of those services are based in the United States and information leaves the European Economic Area, it is protected by the EU-US Data Privacy Framework or by standard contractual clauses.",
      ),
    },
  );
}

/** Builds the text and links for the built-in signer privacy notice. */
export function buildSignerPrivacyNotice(
  settings: Pick<
    SignerPrivacySettings,
    "organizationName" | "retentionDays" | "supportAddress"
  >,
  env: EnvSource = process.env,
): SignerPrivacyNotice {
  const namedOrganization = settings.organizationName?.trim() || null;
  const organizationSubject = namedOrganization ?? defaultOrganizationSubject();
  const organizationObject = namedOrganization ?? defaultOrganizationObject();
  const deployment = resolveSignerPrivacyDeployment(env);
  const retention = settings.retentionDays
    ? tr(
        "Finished documents and their audit trails are deleted {days} days after they are finished.",
        { days: String(settings.retentionDays) },
      )
    : tr(
        "Finished documents and their audit trails are kept until the organization deletes them, because they are evidence of an agreement and many must be kept for years by law.",
      );

  return {
    contact: buildPublicSupportLink(settings.supportAddress),
    deployment,
    description: tr(
      "{subject} uses this site to send documents for electronic signature. This notice says what is collected about you when you sign, why, and what you can do about it.",
      { subject: organizationSubject },
    ),
    organizationObject,
    organizationSubject,
    processors: buildSignerPrivacyProcessorsText(namedOrganization, deployment),
    retention,
    rights: tr(
      "You can ask {organization} for a copy of your information, to correct it, to restrict or object to its use, or to erase it. A signed record may be kept despite a request to erase it while it is needed as evidence or by law (GDPR Article 17(3)). You can also complain to the data protection authority where you live or work.",
      { organization: organizationObject },
    ),
  };
}

/**
 * Resolves `/signer-privacy`: hosted installs use `/privacy`, organizations
 * with a published policy redirect there, and everyone else gets the built-in
 * notice tailored to this deployment.
 */
export function resolveSignerPrivacyPage(
  settings: SignerPrivacySettings,
  env: EnvSource = process.env,
): SignerPrivacyPageResolution {
  if (isHostedMode(env) || settings.hosted) {
    return { destination: "/privacy", kind: "redirect" };
  }

  const customPrivacyUrl = settings.privacyUrl?.trim();

  if (customPrivacyUrl) {
    return { destination: customPrivacyUrl, kind: "redirect" };
  }

  return {
    kind: "notice",
    notice: buildSignerPrivacyNotice(settings, env),
  };
}
