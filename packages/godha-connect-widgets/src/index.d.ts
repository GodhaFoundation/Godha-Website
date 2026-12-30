// SPDX-License-Identifier: MIT
// Copyright 2026 Godha / Innvt contributors.

export type PublicDisplayNameMode =
  | "InitialsOnly"
  | "FirstNameOnly"
  | "FullNameWithGuardianConsent"
  | "FullNameAdult";

export const GODHA_CONNECT_MAX_REPLAY_SECONDS: number;
export const EXACT_CERTIFICATE_CODE_RE: RegExp;
export const WIDGET_BASE_CSS: string;

export function formatPublicDisplayName(fullName: string, mode?: PublicDisplayNameMode): string;
export function validateEnrollmentPayload(payload: Record<string, unknown>): {
  ok: boolean;
  isMinor?: boolean;
  effectiveDisplayNameMode?: PublicDisplayNameMode;
  errors: string[];
};
export function signGodhaWebhookPayload(
  rawBody: string,
  timestampUnixSeconds: number | string,
  secret: string,
): Promise<`sha256=${string}`>;
export function verifyGodhaWebhook(input: {
  rawBody: string;
  signatureHeader: string | null;
  timestampHeader: string | null;
  deliveryIdHeader: string | null;
  secret: string;
  nowUnixSeconds?: number;
  seenDeliveryIds?: Set<string> | null;
  maxSkewSeconds?: number;
}): Promise<
  | { ok: true; duplicate: boolean; envelope: Record<string, unknown>; shouldRefreshBitstring: boolean; cacheTagsToPurge: string[] }
  | { ok: false; code: string }
>;
export function inspectOfflineFoliumCredential(rawJson: string | Record<string, unknown>): {
  validStructure: boolean;
  dualKeyPresent: boolean;
  credentialType?: string | null;
  issuerDid?: string | null;
  holderDisplayName?: string | null;
  trustRing?: string | null;
  bitstringStatusUrl?: string | null;
  errors: string[];
};

export class GodhaConnectClient {
  constructor(options?: { baseUrl?: string; tenantSlug: string; publishableKey?: string; fetchImpl?: typeof fetch });
  getProfile(opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  listBranches(query?: string, opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  listInstructors(query?: string, opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  listSchedules(query?: string, opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  getTournamentBrackets(eventId: string, opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  verifyCredentialByExactCode(certificateCode: string, opts?: { ifNoneMatch?: string }): Promise<{ status: number; data: unknown; etag: string | null }>;
  submitEnrollment(payload: Record<string, unknown>, idempotencyKey?: string): Promise<{ status: number; data: unknown }>;
}

export class GodhaDojoFinderElement extends HTMLElement {}
export class GodhaBatchScheduleElement extends HTMLElement {}
export class GodhaEnrollmentFormElement extends HTMLElement {}
export class GodhaBeltVerifyElement extends HTMLElement {}
export class GodhaTournamentBracketElement extends HTMLElement {}

export const GODHA_WIDGET_TAG_MAP: Readonly<Record<string, CustomElementConstructor>>;
export function registerGodhaConnectWidgets(registry?: CustomElementRegistry): string[];
