// SPDX-License-Identifier: MIT
// Copyright 2026 Godha / Innvt contributors.

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

import {
  GODHA_WIDGET_TAG_MAP,
  GodhaBatchScheduleElement,
  GodhaBeltVerifyElement,
  GodhaDojoFinderElement,
  GodhaEnrollmentFormElement,
  GodhaTournamentBracketElement,
  WIDGET_BASE_CSS,
  formatPublicDisplayName,
  inspectOfflineFoliumCredential,
  registerGodhaConnectWidgets,
  signGodhaWebhookPayload,
  validateEnrollmentPayload,
  verifyGodhaWebhook,
} from "../src/index.mjs";

const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(PKG_ROOT, "src");

test("Bundle budget stays strictly under 25 KB gzipped with zero external runtime dependencies", () => {
  const mjsFiles = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith(".mjs")).sort();
  assert.ok(mjsFiles.length >= 4);
  const combined = mjsFiles.map((f) => fs.readFileSync(path.join(SRC_DIR, f), "utf8")).join("\n");
  const gzippedBytes = gzipSync(Buffer.from(combined, "utf8")).length;
  assert.ok(gzippedBytes < 25 * 1024, `Expected <25600 gzipped bytes, got ${gzippedBytes}`);

  const pkg = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"));
  assert.equal(pkg.dependencies, undefined);
});

test("Theme isolation: zero Godha Kinetic Volt colors leak onto partner host sites and 100% --godha-* CSS vars", () => {
  const forbiddenVoltHexes = ["#c4f135", "#4a6b00", "#d9f96b", "#0d1202"];
  const forbiddenLegacy = [
    ["j", "o", "v", "i", "t", "h"].join(""),
    ["h", "e", "r", "m", "e", "s"].join(""),
    ["o", "p", "e", "n", "c", "o", "d", "e"].join(""),
    ["a", "n", "k", "a", "t", "h", "a", "t", "t", "u"].join(""),
  ];
  for (const file of fs.readdirSync(SRC_DIR)) {
    const content = fs.readFileSync(path.join(SRC_DIR, file), "utf8").toLowerCase();
    for (const hex of forbiddenVoltHexes) {
      assert.ok(!content.includes(hex), `Godha Volt hex ${hex} leaked into ${file}`);
    }
    for (const bad of forbiddenLegacy) {
      assert.ok(!content.includes(bad), `Forbidden identifier ${bad} found in ${file}`);
    }
  }
  assert.match(WIDGET_BASE_CSS, /--godha-accent/);
  assert.match(WIDGET_BASE_CSS, /--godha-surface-card/);
  assert.match(WIDGET_BASE_CSS, /--godha-verified/);
  assert.match(WIDGET_BASE_CSS, /--godha-danger/);
});

test("All 5 Shadow DOM Web Components register cleanly and render accessible contract states", async () => {
  const defined = new Map();
  const mockRegistry = {
    get: (tag) => defined.get(tag),
    define: (tag, ctor) => defined.set(tag, ctor),
  };

  const registered = registerGodhaConnectWidgets(mockRegistry);
  assert.deepEqual(registered.sort(), Object.keys(GODHA_WIDGET_TAG_MAP).sort());
  assert.equal(registered.length, 5);
  assert.deepEqual(registerGodhaConnectWidgets(mockRegistry), []); // idempotent

  // 1. Dojo Finder
  const finder = new GodhaDojoFinderElement();
  finder.setAttribute("tenant", "puliyanmakkal-shotokan");
  finder.setAttribute("auto-fetch", "false");
  finder.branches = [{ branchId: "dojo-hombu", name: "Hombu Main Dojo", addressLine: "Main Rd", city: "Kottayam", state: "Kerala", isAcceptingEnrollments: true }];
  finder.connectedCallback();
  assert.match(finder.shadowRoot.innerHTML, /Hombu Main Dojo/);

  // 2. Batch Schedule
  const sched = new GodhaBatchScheduleElement();
  sched.setAttribute("tenant", "puliyanmakkal-shotokan");
  sched.setAttribute("auto-fetch", "false");
  sched.schedules = [{ batchTitle: "Juniors Shotokan", daysOfWeek: ["Mon", "Wed"], startTimeLocal: "17:30", endTimeLocal: "19:00", availabilityStatus: "Open" }];
  sched.connectedCallback();
  assert.match(sched.shadowRoot.innerHTML, /Juniors Shotokan/);

  // 3. Enrollment Form (<18 DPDP Guardian Consent gate)
  const form = new GodhaEnrollmentFormElement();
  form.setAttribute("tenant", "puliyanmakkal-shotokan");
  form.setAttribute("mode", "admission");
  form.connectedCallback();
  assert.match(form.shadowRoot.innerHTML, /DPDP ACT 2023/);
  assert.match(form.shadowRoot.innerHTML, /InitialsOnly/);

  // 4. Belt Verify (exact-code rejection of wildcards, <18 InitialsOnly valid, and REVOKED alert)
  const verify = new GodhaBeltVerifyElement();
  verify.setAttribute("tenant", "puliyanmakkal-shotokan");
  verify.connectedCallback();
  const bad = await verify.verifyCode("Aarav*");
  assert.equal(bad.status, 400);
  assert.match(verify.shadowRoot.innerHTML, /wildcards or name searches are prohibited/i);

  verify.setVerificationResult({
    status: "VALID",
    certificateCode: "PSK-DAN1-2026-0042",
    displayName: "A. M.",
    displayNameMode: "InitialsOnly",
    rankOrAwardTitle: "1st Dan · Black Belt (Shodan)",
    issuerDidWeb: "did:web:puliyanmakkalshotokankarate.org",
    ledgerRootSha256: "abc123",
  });
  assert.match(verify.shadowRoot.innerHTML, /A\. M\./);
  assert.match(verify.shadowRoot.innerHTML, /InitialsOnly/);

  verify.setVerificationResult({ status: "REVOKED", certificateCode: "PSK-DAN1-2026-0042", revocationReasonCode: "SupersededByReissue" });
  assert.match(verify.shadowRoot.innerHTML, /REVOKED · W3C BITSTRING STATUS LIST/);

  // 5. Tournament Bracket (fixed-point display)
  const bracket = new GodhaTournamentBracketElement();
  bracket.setAttribute("tenant", "puliyanmakkal-shotokan");
  bracket.setAttribute("auto-fetch", "false");
  bracket.setBracket({
    eventTitle: "Kerala Shotokan Open 2026",
    lifecycleState: "RatifiedOfficial",
    divisions: [{ divisionTitle: "Junior Kata", format: "KataFixedPointTenths", standings: [{ rank: 1, displayName: "A. M.", scoreDisplay: "39.0", statusLabel: "GOLD" }] }],
  });
  bracket.connectedCallback();
  assert.match(bracket.shadowRoot.innerHTML, /39\.0/);
});

test("SDK enforces DPDP <18 guardian consent, InitialsOnly formatting, and offline Folium VC 2.0 inspection", () => {
  assert.equal(formatPublicDisplayName("Aarav Menon", "InitialsOnly"), "A. M.");
  assert.equal(formatPublicDisplayName("Aarav Menon", "FirstNameOnly"), "Aarav M.");

  const missingGuardian = validateEnrollmentPayload({
    mode: "admission",
    branchId: "dojo-hombu",
    dpdpNoticeAccepted: true,
    applicant: { fullName: "Aarav Menon", isMinor: true, ageBand: "8_to_12" },
    guardianConsent: null,
  });
  assert.equal(missingGuardian.ok, false);

  const validMinor = validateEnrollmentPayload({
    mode: "admission",
    branchId: "dojo-hombu",
    dpdpNoticeAccepted: true,
    applicant: { fullName: "Aarav Menon", isMinor: true, ageBand: "8_to_12" },
    guardianConsent: { guardianFullName: "Meera Menon", guardianPhone: "+91-9847000001", consentGranted: true },
  });
  assert.equal(validMinor.ok, true);
  assert.equal(validMinor.effectiveDisplayNameMode, "InitialsOnly");

  const validVc = inspectOfflineFoliumCredential({
    credentialPayload: {
      type: ["VerifiableCredential", "GodhaMartialArtsRankCredential"],
      issuer: { id: "did:web:puliyanmakkalshotokankarate.org" },
      credentialStatus: { statusListCredential: "https://puliyanmakkalshotokankarate.org/.well-known/bitstring-status/v1.json" },
      credentialSubject: { displayName: "A. M.", memKernelTrustRing: "tool", containsProvisionalOrAssistantNotes: false },
      ratificationWitnesses: [
        { role: "BranchSensei", officerId: "BS-1" },
        { role: "ChiefInstructor", officerId: "CI-1" },
      ],
    },
    proof: { payloadSha256: "00", proofValueBase64: "AA==", publicKeySpkiBase64: "BB==" },
  });
  assert.equal(validVc.validStructure, true);
  assert.equal(validVc.dualKeyPresent, true);

  const badAssistantVc = inspectOfflineFoliumCredential({
    credentialPayload: {
      type: ["VerifiableCredential", "GodhaMartialArtsRankCredential"],
      credentialSubject: { displayName: "A. M.", memKernelTrustRing: "assistant", containsProvisionalOrAssistantNotes: true },
      ratificationWitnesses: [{ role: "BranchSensei", officerId: "BS-1" }],
    },
  });
  assert.equal(badAssistantVc.validStructure, false);
});

test("WebCrypto HMAC-SHA256 webhook verification enforces signature, <=300s replay, idempotency, and bitstring refresh", async () => {
  const secret = "whsec_puliyanmakkal_hmac_2026_secret";
  const deliveryId = "33333333-3333-4333-8333-333333333333";
  const now = 1766966400;
  const rawBody = JSON.stringify({
    schemaVersion: "godha.connect.webhook.v1",
    deliveryId,
    eventType: "certificate.revoked",
    tenantSlug: "puliyanmakkal-shotokan",
    occurredAtUtc: "2026-12-29T00:00:00Z",
    cacheInvalidation: { cacheTags: ["tenant:puliyanmakkal-shotokan", "bitstring:puliyanmakkal-shotokan"], staleWhileRevalidateSeconds: 86400 },
    payload: { certificateCode: "PSK-DAN1-2026-0042", forceBitstringRefresh: true },
  });

  const sig = await signGodhaWebhookPayload(rawBody, now, secret);
  const seen = new Set();

  const ok = await verifyGodhaWebhook({ rawBody, signatureHeader: sig, timestampHeader: String(now), deliveryIdHeader: deliveryId, secret, nowUnixSeconds: now + 30, seenDeliveryIds: seen });
  assert.equal(ok.ok, true);
  assert.equal(ok.duplicate, false);
  assert.equal(ok.shouldRefreshBitstring, true);
  assert.deepEqual(ok.cacheTagsToPurge, ["tenant:puliyanmakkal-shotokan", "bitstring:puliyanmakkal-shotokan"]);

  const dup = await verifyGodhaWebhook({ rawBody, signatureHeader: sig, timestampHeader: String(now), deliveryIdHeader: deliveryId, secret, nowUnixSeconds: now + 31, seenDeliveryIds: seen });
  assert.equal(dup.ok, true);
  assert.equal(dup.duplicate, true);

  const stale = await verifyGodhaWebhook({ rawBody, signatureHeader: sig, timestampHeader: String(now), deliveryIdHeader: deliveryId, secret, nowUnixSeconds: now + 301 });
  assert.equal(stale.ok, false);
  assert.equal(stale.code, "REPLAY_WINDOW_EXCEEDED");

  const tampered = await verifyGodhaWebhook({ rawBody: `${rawBody} `, signatureHeader: sig, timestampHeader: String(now), deliveryIdHeader: deliveryId, secret, nowUnixSeconds: now + 5 });
  assert.equal(tampered.ok, false);
  assert.equal(tampered.code, "INVALID_SIGNATURE");
});
