import assert from "node:assert/strict";
import test from "node:test";

import { extractSigningToken, relayInvitation, signHookBody } from "./invitation-hook.ts";

test("extracts the token of a signing link", () => {
  assert.equal(
    extractSigningToken("Open https://sign.example.com/sign/abc_DEF-123 to sign"),
    "abc_DEF-123",
  );
  assert.equal(extractSigningToken("no link here"), null);
});

test("signs like Standard Webhooks", () => {
  const secret = `whsec_${Buffer.from("k").toString("base64")}`;
  assert.match(signHookBody(secret, "id", "1", "{}"), /^v1,[A-Za-z0-9+/=]+$/);
});

test("does nothing unless configured, and ignores other templates", async () => {
  const message = {
    subject: "s", template: "signing_invitation" as const,
    textBody: "https://x.test/sign/abc", to: "a@b.co",
  };
  assert.equal(await relayInvitation(message, {}), false);
  assert.equal(
    await relayInvitation(
      { ...message, template: "contact_form" as const },
      { INVITATION_HOOK_SECRET: "whsec_aw==", INVITATION_HOOK_URL: "https://h.test" },
    ),
    false,
  );
});
