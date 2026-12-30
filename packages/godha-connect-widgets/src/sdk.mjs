// SPDX-License-Identifier: MIT
// Copyright 2026 Godha / Innvt contributors.

/**
 * Canonical @godha/connect-sdk (v1):
 * - Typed fetch client for all 7 /connect/v1/tenants/{slug}/... OpenAPI endpoints
 * - Pure WebCrypto HMAC-SHA256 webhook signer & constant-time <=300s replay-guarded verifier
 * - India DPDP Act 2023 minor (<18) enrollment validator & InitialsOnly formatter
 * - Offline Folium W3C VC 2.0 (GodhaMartialArtsRankCredential / GodhaChampionshipRecord) inspector
 */

export const GODHA_CONNECT_MAX_REPLAY_SECONDS = 300;
export const EXACT_CERTIFICATE_CODE_RE = /^[A-Za-z0-9][A-Za-z0-9-]{5,63}$/;

export function formatPublicDisplayName(fullName, mode = "InitialsOnly") {
  const tokens = String(fullName ?? "").trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return "A.";
  switch (mode) {
    case "FirstNameOnly":
      return tokens.length === 1 ? tokens[0] : `${tokens[0]} ${tokens[tokens.length - 1][0].toUpperCase()}.`;
    case "FullNameWithGuardianConsent":
    case "FullNameAdult":
      return tokens.join(" ");
    case "InitialsOnly":
    default:
      return tokens.map((t) => `${t[0].toUpperCase()}.`).join(" ");
  }
}

export function validateEnrollmentPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== "object") {
    return { ok: false, errors: ["Enrollment payload must be an object."] };
  }
  if (!["trial", "admission", "grading_camp"].includes(payload.mode)) {
    errors.push("mode must be trial, admission, or grading_camp.");
  }
  if (!payload.branchId || typeof payload.branchId !== "string") {
    errors.push("branchId is required.");
  }
  if (payload.dpdpNoticeAccepted !== true) {
    errors.push("dpdpNoticeAccepted must be true.");
  }
  const app = payload.applicant;
  if (!app || typeof app.fullName !== "string" || app.fullName.trim().length < 2) {
    errors.push("applicant.fullName (min 2 chars) is required.");
  }
  const isMinor = Boolean(app?.isMinor) || ["under_8", "8_to_12", "13_to_17", "5-7", "8-15", "16-17"].includes(app?.ageBand);
  if (isMinor) {
    const gc = payload.guardianConsent;
    if (!gc || gc.consentGranted !== true || !gc.guardianFullName || !gc.guardianPhone) {
      errors.push("DPDP Act 2023 requires active guardianConsent (guardianFullName, guardianPhone, consentGranted=true) for minors (<18).");
    }
  }
  return {
    ok: errors.length === 0,
    isMinor,
    effectiveDisplayNameMode: isMinor
      ? (payload.guardianConsent?.publicDisplayNameMode && payload.guardianConsent.publicDisplayNameMode !== "FullNameAdult"
          ? payload.guardianConsent.publicDisplayNameMode
          : "InitialsOnly")
      : "FullNameAdult",
    errors,
  };
}

function bufferToHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualString(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function signGodhaWebhookPayload(rawBody, timestampUnixSeconds, secret) {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(`${timestampUnixSeconds}.${rawBody}`),
  );
  return `sha256=${bufferToHex(sig)}`;
}

export async function verifyGodhaWebhook({
  rawBody,
  signatureHeader,
  timestampHeader,
  deliveryIdHeader,
  secret,
  nowUnixSeconds = Math.floor(Date.now() / 1000),
  seenDeliveryIds = null,
  maxSkewSeconds = GODHA_CONNECT_MAX_REPLAY_SECONDS,
}) {
  if (!signatureHeader || !timestampHeader || !deliveryIdHeader) {
    return { ok: false, code: "MISSING_HEADERS" };
  }
  const ts = Number.parseInt(String(timestampHeader), 10);
  if (!Number.isFinite(ts) || String(ts) !== String(timestampHeader).trim()) {
    return { ok: false, code: "INVALID_TIMESTAMP" };
  }
  if (Math.abs(nowUnixSeconds - ts) > maxSkewSeconds) {
    return { ok: false, code: "REPLAY_WINDOW_EXCEEDED" };
  }
  const expected = await signGodhaWebhookPayload(rawBody, ts, secret);
  if (!timingSafeEqualString(expected.toLowerCase(), String(signatureHeader).trim().toLowerCase())) {
    return { ok: false, code: "INVALID_SIGNATURE" };
  }
  let envelope;
  try {
    envelope = JSON.parse(rawBody);
  } catch {
    return { ok: false, code: "INVALID_PAYLOAD" };
  }
  if (envelope.deliveryId !== String(deliveryIdHeader).trim()) {
    return { ok: false, code: "DELIVERY_ID_MISMATCH" };
  }
  if (seenDeliveryIds && seenDeliveryIds.has(envelope.deliveryId)) {
    return { ok: true, duplicate: true, envelope, shouldRefreshBitstring: false, cacheTagsToPurge: [] };
  }
  if (seenDeliveryIds) {
    seenDeliveryIds.add(envelope.deliveryId);
  }
  const cacheTags = envelope.cacheInvalidation?.cacheTags ?? envelope.cacheTags ?? [];
  const shouldRefreshBitstring =
    envelope.eventType === "certificate.revoked" || Boolean(envelope.payload?.forceBitstringRefresh);
  return { ok: true, duplicate: false, envelope, shouldRefreshBitstring, cacheTagsToPurge: cacheTags };
}

export function inspectOfflineFoliumCredential(rawJson) {
  const errors = [];
  let doc;
  try {
    doc = typeof rawJson === "string" ? JSON.parse(rawJson) : rawJson;
  } catch {
    return { validStructure: false, errors: ["Invalid JSON."], dualKeyPresent: false };
  }
  const payload = doc?.credentialPayload ?? doc;
  const proof = doc?.proof;
  const subject = payload?.credentialSubject;
  const witnesses = Array.isArray(payload?.ratificationWitnesses) ? payload.ratificationWitnesses : [];
  const types = Array.isArray(payload?.type) ? payload.type : [];

  if (!types.includes("VerifiableCredential")) errors.push("Missing VerifiableCredential type.");
  if (!subject || subject.memKernelTrustRing !== "tool") errors.push("memKernelTrustRing must be 'tool' ([T]).");
  if (subject?.containsProvisionalOrAssistantNotes !== false) errors.push("Provisional/assistant [A] notes are prohibited in credentials.");
  if (!proof?.payloadSha256 || !proof?.proofValueBase64 || !proof?.publicKeySpkiBase64) errors.push("Missing DataIntegrityProof signature fields.");

  const distinctRoles = new Set(witnesses.map((w) => w.role).filter(Boolean));
  const dualKeyPresent = witnesses.length >= 2 && distinctRoles.size >= 2;
  if (!dualKeyPresent) errors.push("Dual-key examiner/officer ratification witnesses required.");

  return {
    validStructure: errors.length === 0,
    dualKeyPresent,
    credentialType: types.find((t) => t.startsWith("Godha")) ?? types[0] ?? null,
    issuerDid: payload?.issuer?.id ?? null,
    holderDisplayName: subject?.displayName ?? subject?.athleteName ?? null,
    trustRing: subject?.memKernelTrustRing ?? null,
    bitstringStatusUrl: payload?.credentialStatus?.statusListCredential ?? null,
    errors,
  };
}

export class GodhaConnectClient {
  constructor({ baseUrl = "https://connect.godha.app", tenantSlug, publishableKey = "", fetchImpl = globalThis.fetch } = {}) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.tenantSlug = tenantSlug;
    this.publishableKey = publishableKey;
    this.fetchImpl = fetchImpl;
  }

  headers(extra = {}) {
    const h = { Accept: "application/json", ...extra };
    if (this.publishableKey) h["X-Godha-Publishable-Key"] = this.publishableKey;
    return h;
  }

  async getJson(path, { ifNoneMatch } = {}) {
    const extra = ifNoneMatch ? { "If-None-Match": ifNoneMatch } : {};
    const resp = await this.fetchImpl(`${this.baseUrl}/connect/v1/tenants/${encodeURIComponent(this.tenantSlug)}${path}`, {
      method: "GET",
      headers: this.headers(extra),
    });
    const etag = resp.headers?.get?.("etag") ?? null;
    if (resp.status === 304) return { status: 304, data: null, etag };
    const data = await resp.json();
    return { status: resp.status, data, etag };
  }

  getProfile(opts) { return this.getJson("/profile", opts); }
  listBranches(query = "", opts) { return this.getJson(`/branches${query}`, opts); }
  listInstructors(query = "", opts) { return this.getJson(`/instructors${query}`, opts); }
  listSchedules(query = "", opts) { return this.getJson(`/schedules${query}`, opts); }
  getTournamentBrackets(eventId, opts) { return this.getJson(`/tournaments/${encodeURIComponent(eventId)}/brackets`, opts); }

  async verifyCredentialByExactCode(certificateCode, opts) {
    const clean = String(certificateCode ?? "").trim();
    if (!EXACT_CERTIFICATE_CODE_RE.test(clean)) {
      return { status: 400, data: { code: "invalid_certificate_code" }, etag: null };
    }
    return this.getJson(`/credentials/verify/${encodeURIComponent(clean)}`, opts);
  }

  async submitEnrollment(payload, idempotencyKey) {
    const check = validateEnrollmentPayload(payload);
    if (!check.ok) {
      return { status: 422, data: { code: "validation_failed", errors: check.errors } };
    }
    const resp = await this.fetchImpl(`${this.baseUrl}/connect/v1/tenants/${encodeURIComponent(this.tenantSlug)}/enrollments`, {
      method: "POST",
      headers: this.headers({
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey || globalThis.crypto.randomUUID(),
      }),
      body: JSON.stringify(payload),
    });
    return { status: resp.status, data: await resp.json() };
  }
}
