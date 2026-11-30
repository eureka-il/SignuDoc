import { createHmac, randomUUID } from "node:crypto";

import { getDb, queryOne } from "../db/connection.ts";
import type { TransactionalEmailMessage } from "./email.ts";
import { hashOpaqueToken } from "./opaque-tokens.ts";

// EUREKA addition: lets the host app hand a signer's link over another channel
// (WhatsApp) and, when it says so, skip the email. Off unless INVITATION_HOOK_URL
// and INVITATION_HOOK_SECRET are both set. Fails open: any error means the email goes.
//
// The hook gets one signed POST (Standard Webhooks headers, secret "whsec_<base64>") with the envelope and
// signer ids resolved from the link's token, and answers { "suppressEmail": true | false }.

const HOOKED_TEMPLATES: ReadonlySet<string> = new Set([
  "signing_invitation",
  "manual_nudge",
  "automatic_reminder",
]);
const HOOK_TIMEOUT_MS = 5000;
const SIGN_LINK = /https?:\/\/[^\s"'<>]+\/sign\/([A-Za-z0-9_-]+)/;

export function extractSigningToken(textBody: string): string | null {
  return SIGN_LINK.exec(textBody)?.[1] ?? null;
}

export function signHookBody(
  secret: string,
  id: string,
  timestamp: string,
  body: string,
): string {
  const key = Buffer.from(secret.slice("whsec_".length), "base64");
  return `v1,${createHmac("sha256", key).update(`${id}.${timestamp}.${body}`).digest("base64")}`;
}

/** True when the host asked that this message not be emailed. */
export async function relayInvitation(
  message: TransactionalEmailMessage,
  env: Readonly<Record<string, string | undefined>> = process.env,
): Promise<boolean> {
  const url = env.INVITATION_HOOK_URL;
  const secret = env.INVITATION_HOOK_SECRET;

  if (!url || !secret?.startsWith("whsec_") || !HOOKED_TEMPLATES.has(message.template)) {
    return false;
  }

  try {
    const signingUrl = SIGN_LINK.exec(message.textBody)?.[0];
    const token = extractSigningToken(message.textBody);

    if (!signingUrl || !token) {
      return false;
    }

    const signer = await queryOne<{ envelopeId: string; id: string }>(
      getDb(),
      `SELECT id, envelope_id AS "envelopeId" FROM signers WHERE signing_token_hash = $1 LIMIT 1`,
      [hashOpaqueToken(token)],
    );

    if (!signer) {
      return false;
    }

    const body = JSON.stringify({
      envelopeId: signer.envelopeId,
      signerId: signer.id,
      signingUrl,
      template: message.template,
    });
    const id = `msg_${randomUUID()}`;
    const timestamp = String(Math.floor(Date.now() / 1000));
    const response = await fetch(url, {
      body,
      headers: {
        "content-type": "application/json",
        "webhook-id": id,
        "webhook-signature": signHookBody(secret, id, timestamp, body),
        "webhook-timestamp": timestamp,
      },
      method: "POST",
      signal: AbortSignal.timeout(HOOK_TIMEOUT_MS),
    });

    if (!response.ok) {
      return false;
    }

    const answer = (await response.json().catch(() => null)) as {
      suppressEmail?: unknown;
    } | null;

    return answer?.suppressEmail === true;
  } catch (error) {
    console.error("Invitation hook failed; sending the email:", error);

    return false;
  }
}
