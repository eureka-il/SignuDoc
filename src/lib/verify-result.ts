import { LOCALE, tr } from "./i18n/index.ts";

// Shared public result types and verdict formatting for /verify. Kept free of
// database imports so the Verify form can format verdicts directly on the
// client while unit tests cover the exact wording in Node.

export type VerifyFileKind = "signed-document" | "certificate";

export type VerifyEnvelopeStatus = "completed" | "declined" | "voided";

export type VerifyResult =
  | { match: false }
  | {
      /** People who approved or rejected instead of signing. */
      approverCount: number;
      envelopeDeleted: false;
      envelopeId: string;
      fileKind: VerifyFileKind;
      finishedAt: number | null;
      match: true;
      signerCount: number;
      status: VerifyEnvelopeStatus;
      title: string;
    }
  | {
      deletedAt: number | null;
      envelopeDeleted: true;
      envelopeId: string | null;
      fileKind: VerifyFileKind;
      finishedAt: number | null;
      match: true;
      status: VerifyEnvelopeStatus | null;
      title: string | null;
    };

export type VerifyVerdict = {
  detail: string;
  heading: string;
  tone: "danger" | "success";
};

const dateFormatter = new Intl.DateTimeFormat(
  LOCALE === "he" ? "he-IL" : "en-US",
  {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  },
);

function statusWord(status: VerifyEnvelopeStatus): string {
  return status === "completed"
    ? tr("completed")
    : status === "declined"
      ? tr("declined")
      : tr("voided");
}

function formatUtcTimestamp(timestamp: number): string {
  return `${dateFormatter.format(new Date(timestamp * 1000))} UTC`;
}

function describeFinish(
  status: VerifyEnvelopeStatus,
  finishedAt: number | null,
): string {
  return finishedAt !== null
    ? tr("The envelope was {status} on {date}.", {
        date: formatUtcTimestamp(finishedAt),
        status: statusWord(status),
      })
    : tr("The envelope was {status}.", { status: statusWord(status) });
}

export function formatVerifyVerdict(result: VerifyResult): VerifyVerdict {
  if (!result.match) {
    return {
      detail: tr(
        "This site has no record of this exact file. It may be an unsigned copy, have been changed or saved again by another program, come from somewhere else, or belong to a record that has been removed. Check the digital seal in a PDF reader, or ask the sender for their copy.",
      ),
      heading: tr("No match."),
      tone: "danger",
    };
  }

  const fileLabel =
    result.fileKind === "signed-document"
      ? tr("signed document")
      : tr("audit certificate");
  const unchanged = (title: string | null) =>
    title
      ? tr(
          "This file is unchanged. It is the {file} this site produced for \u201c{title}\u201d.",
          { file: fileLabel, title },
        )
      : tr("This file is unchanged. It is the {file} this site produced.", {
          file: fileLabel,
        });

  if (result.envelopeDeleted) {
    const heading = unchanged(result.title);
    const details: string[] = [];

    if (result.status) {
      details.push(describeFinish(result.status, result.finishedAt));
    }

    details.push(
      result.deletedAt !== null
        ? tr("Its envelope record was deleted from this site on {date}.", {
            date: formatUtcTimestamp(result.deletedAt),
          })
        : tr("Its envelope record has since been deleted from this site."),
    );

    if (result.envelopeId) {
      details.push(tr("Envelope ID {id}.", { id: result.envelopeId }));
    }

    return {
      detail: details.join(" "),
      heading,
      tone: "success",
    };
  }

  const people = result.approverCount
    ? tr("{signers} and {approvers}", {
        approvers:
          result.approverCount === 1
            ? tr("1 approver")
            : tr("{count} approvers", { count: result.approverCount }),
        signers:
          result.signerCount === 1
            ? tr("1 signer")
            : tr("{count} signers", { count: result.signerCount }),
      })
    : result.signerCount === 1
      ? tr("1 signer")
      : tr("{count} signers", { count: result.signerCount });

  return {
    detail: `${
      result.finishedAt !== null
        ? tr("The envelope was {status} on {date} with {people}.", {
            date: formatUtcTimestamp(result.finishedAt),
            people,
            status: statusWord(result.status),
          })
        : tr("The envelope was {status} with {people}.", {
            people,
            status: statusWord(result.status),
          })
    } ${tr("Envelope ID {id}.", { id: result.envelopeId })}`,
    heading: unchanged(result.title),
    tone: "success",
  };
}
