import { type Branding } from "../branding.ts";
import { formatDeadline } from "../envelope-deadline.ts";
import { tr, trHtml } from "../i18n/index.ts";
import { escapeHtml } from "../utils/html.ts";
import { withUserEmailLegalFooter } from "./email-legal-footer.ts";
import { type TransactionalEmailMessage } from "./email.ts";

type SigningInvitationEmailInput = {
  branding: Branding;
  envelopeTitle: string;
  /** The envelope's deadline, when it has one. */
  expiresAt?: number | null;
  /** An approver is asked to approve, not to sign. A signer by default. */
  role?: "approver" | "signer";
  senderName: string;
  signerEmail: string;
  signerName: string;
  signingUrl: string;
};

/** "This request expires on …", or nothing for an envelope with no deadline. */
export function buildDeadlineLine(
  expiresAt: number | null | undefined,
): string | null {
  return typeof expiresAt === "number"
    ? tr("This request expires on {date}.", { date: formatDeadline(expiresAt) })
    : null;
}

/** What the person is asked to do, in the invitation and the reminders. */
export function describeRequestedAction(
  role: "approver" | "signer" = "signer",
) {
  return role === "approver"
    ? {
        accountLine: tr("You do not need a {product} account to approve."),
        linkText: tr("Review and approve or reject the document"),
        noun: tr("approval"),
        requestedSubject: tr('{sender} requested your approval on "{title}"'),
        verb: tr("approve"),
        waitingSubject: tr(
          'Reminder: {sender} is waiting for your approval on "{title}"',
        ),
        reminderSubject: tr(
          '{sender} sent you a reminder to approve "{title}"',
        ),
        waitingLine: tr(
          '{sender} is still waiting for your approval on "{title}", sent through {product}.',
        ),
        reminderLine: tr(
          '{sender} sent you a reminder to approve "{title}" through {product}.',
        ),
      }
    : {
        accountLine: tr("You do not need a {product} account to sign."),
        linkText: tr("Review and sign the document"),
        noun: tr("signature"),
        requestedSubject: tr('{sender} requested your signature on "{title}"'),
        verb: tr("sign"),
        waitingSubject: tr(
          'Reminder: {sender} is waiting for your signature on "{title}"',
        ),
        reminderSubject: tr('{sender} sent you a reminder to sign "{title}"'),
        waitingLine: tr(
          '{sender} is still waiting for your signature on "{title}", sent through {product}.',
        ),
        reminderLine: tr(
          '{sender} sent you a reminder to sign "{title}" through {product}.',
        ),
      };
}

export function buildSigningInvitationEmail(
  input: SigningInvitationEmailInput,
): TransactionalEmailMessage {
  const { productName } = input.branding;
  const action = describeRequestedAction(input.role);
  const values = {
    product: productName,
    sender: input.senderName,
    title: input.envelopeTitle,
  };
  const subject = tr(action.requestedSubject, values);
  const deadlineLine = buildDeadlineLine(input.expiresAt);
  const sentLine = tr('{sender} sent you "{title}" through {product}.', values);
  const textBody = [
    tr("Hi {name},", { name: input.signerName }),
    "",
    sentLine,
    "",
    `${action.linkText}:`,
    input.signingUrl,
    ...(deadlineLine ? ["", deadlineLine] : []),
    "",
    tr(action.accountLine, values),
    tr(
      "If you receive a newer invitation or reminder link, use the newest one.",
    ),
  ].join("\n");
  const htmlBody = [
    `<p>${trHtml("Hi {name},", { name: input.signerName })}</p>`,
    `<p>${trHtml("{sender} sent you &ldquo;{title}&rdquo; through {product}.", values)}</p>`,
    `<p><a href="${escapeHtml(input.signingUrl)}">${escapeHtml(action.linkText)}</a></p>`,
    deadlineLine ? `<p>${escapeHtml(deadlineLine)}</p>` : "",
    `<p>${escapeHtml(tr(action.accountLine, values))}</p>`,
    `<p>${escapeHtml(tr("If you receive a newer invitation or reminder link, use the newest one."))}</p>`,
  ].join("");
  const legalFooter = withUserEmailLegalFooter(
    {
      htmlBody,
      textBody,
    },
    input.branding,
  );

  return {
    htmlBody: legalFooter.htmlBody,
    subject,
    template: "signing_invitation",
    textBody: legalFooter.textBody,
    to: input.signerEmail,
  };
}
