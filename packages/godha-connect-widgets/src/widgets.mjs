// SPDX-License-Identifier: MIT
// Copyright 2026 Godha / Innvt contributors.

import {
  EXACT_CERTIFICATE_CODE_RE,
  GodhaConnectClient,
  inspectOfflineFoliumCredential,
  validateEnrollmentPayload,
} from "./sdk.mjs";
import { WIDGET_BASE_CSS } from "./styles.mjs";

const BaseElement = typeof globalThis.HTMLElement !== "undefined"
  ? globalThis.HTMLElement
  : class BaseElementStub {
      constructor() {
        this._attrs = new Map();
        this.shadowRoot = null;
      }
      attachShadow() {
        this.shadowRoot = { innerHTML: "", querySelectorAll: () => [], getElementById: () => null };
        return this.shadowRoot;
      }
      getAttribute(name) { return this._attrs.get(name) ?? null; }
      setAttribute(name, value) { this._attrs.set(name, String(value)); }
    };

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createClientFromElement(el) {
  return new GodhaConnectClient({
    baseUrl: el.getAttribute("base-url") || "https://connect.godha.app",
    tenantSlug: el.getAttribute("tenant") || "puliyanmakkal-shotokan",
    publishableKey: el.getAttribute("api-key") || "",
  });
}

export class GodhaDojoFinderElement extends BaseElement {
  static get observedAttributes() { return ["tenant", "api-key", "base-url", "locale"]; }
  constructor() {
    super();
    this.branches = [];
    this.selectedBranchId = "";
  }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
    if (this.getAttribute("auto-fetch") !== "false" && typeof globalThis.fetch === "function") {
      void this.refresh();
    }
  }
  async refresh() {
    try {
      const { status, data } = await createClientFromElement(this).listBranches();
      if (status === 200 && Array.isArray(data?.branches)) {
        this.branches = data.branches;
        if (!this.selectedBranchId && this.branches[0]) this.selectedBranchId = this.branches[0].branchId;
        this.render();
      }
    } catch { /* resilient offline fallback */ }
  }
  render() {
    if (!this.shadowRoot) return;
    const tenant = esc(this.getAttribute("tenant") || "puliyanmakkal-shotokan");
    const items = this.branches.length
      ? this.branches.map((b) => `
        <button type="button" class="item ${b.branchId === this.selectedBranchId ? "active" : ""}" data-branch-id="${esc(b.branchId)}">
          <div class="row"><h3 class="title">${esc(b.name)}</h3><span class="badge badge-verified">${b.isAcceptingEnrollments ? "OPEN" : "WAITLIST"}</span></div>
          <p class="muted">${esc(b.addressLine)}, ${esc(b.city)}, ${esc(b.state)}</p>
        </button>`).join("")
      : `<div class="item"><p class="muted">Connect a Godha tenant endpoint to display active dojos and centres.</p></div>`;
    this.shadowRoot.innerHTML = `<style>${WIDGET_BASE_CSS}</style><section class="panel" aria-label="Dojo Finder"><div class="eyebrow"><span>&lt;godha-dojo-finder tenant="${tenant}"&gt;</span><span class="badge badge-verified">GODHA CONNECT</span></div><div class="stack">${items}</div><div class="footer-attr"><span>Tenant-Isolated Directory</span><span>WCAG AA/AAA</span></div></section>`;
  }
}

export class GodhaBatchScheduleElement extends BaseElement {
  static get observedAttributes() { return ["tenant", "branch", "discipline", "age-group", "api-key", "base-url"]; }
  constructor() {
    super();
    this.schedules = [];
  }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
    if (this.getAttribute("auto-fetch") !== "false" && typeof globalThis.fetch === "function") {
      void this.refresh();
    }
  }
  async refresh() {
    const params = new URLSearchParams();
    for (const [attr, key] of [["branch", "branchId"], ["discipline", "discipline"], ["age-group", "ageGroup"]]) {
      const val = this.getAttribute(attr);
      if (val) params.set(key, val);
    }
    const qs = params.toString() ? `?${params.toString()}` : "";
    try {
      const { status, data } = await createClientFromElement(this).listSchedules(qs);
      if (status === 200 && Array.isArray(data?.schedules)) {
        this.schedules = data.schedules;
        this.render();
      }
    } catch { /* resilient offline fallback */ }
  }
  render() {
    if (!this.shadowRoot) return;
    const tenant = esc(this.getAttribute("tenant") || "puliyanmakkal-shotokan");
    const rows = this.schedules.length
      ? this.schedules.map((s) => `
        <div class="item">
          <div class="row"><h3 class="title">${esc(s.batchTitle)}</h3><span class="badge badge-verified">${esc(s.availabilityStatus)}</span></div>
          <p class="muted mono">${esc((s.daysOfWeek || []).join(" · "))} · ${esc(s.startTimeLocal)}–${esc(s.endTimeLocal)} (${esc(s.timezone || "Asia/Kolkata")})</p>
        </div>`).join("")
      : `<div class="item"><p class="muted">No batches loaded yet for the selected filter.</p></div>`;
    this.shadowRoot.innerHTML = `<style>${WIDGET_BASE_CSS}</style><section class="panel" aria-label="Batch Schedule"><div class="eyebrow"><span>&lt;godha-batch-schedule tenant="${tenant}"&gt;</span><span class="badge badge-neutral">STALE-WHILE-REVALIDATE</span></div><div class="stack">${rows}</div><div class="footer-attr"><span>GET /connect/v1/tenants/${tenant}/schedules</span><span>Godha Connect</span></div></section>`;
  }
}

export class GodhaEnrollmentFormElement extends BaseElement {
  static get observedAttributes() { return ["tenant", "mode", "branch", "api-key", "base-url", "locale"]; }
  constructor() {
    super();
    this.isMinor = true;
    this.statusMessage = "";
    this.errorMessage = "";
  }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
  }
  validateDraft(payload) {
    return validateEnrollmentPayload(payload);
  }
  render() {
    if (!this.shadowRoot) return;
    const tenant = esc(this.getAttribute("tenant") || "puliyanmakkal-shotokan");
    const mode = esc(this.getAttribute("mode") || "trial");
    const guardianBlock = this.isMinor
      ? `<div class="consent-gate" role="region" aria-label="DPDP Act 2023 Minor Guardian Consent">
          <div class="eyebrow"><span>DPDP ACT 2023 · MANDATORY GUARDIAN CONSENT (&lt;18)</span></div>
          <div class="grid-2">
            <label class="field">Guardian Full Name<input name="guardianFullName" required minlength="2" /></label>
            <label class="field">Guardian Phone<input name="guardianPhone" required minlength="8" /></label>
          </div>
          <label class="field">Public Display Mode (Default InitialsOnly)
            <select name="publicDisplayNameMode">
              <option value="InitialsOnly" selected>InitialsOnly (Default)</option>
              <option value="FirstNameOnly">FirstNameOnly</option>
              <option value="FullNameWithGuardianConsent">FullNameWithGuardianConsent</option>
            </select>
          </label>
          <label class="row"><input type="checkbox" name="consentGranted" required style="width:18px;min-height:18px" /><span>I confirm Guardian Consent under India DPDP Act 2023 (revocable anytime).</span></label>
        </div>`
      : "";
    this.shadowRoot.innerHTML = `<style>${WIDGET_BASE_CSS}</style><section class="panel" aria-label="Enrollment Intake Form"><div class="eyebrow"><span>&lt;godha-enrollment-form mode="${mode}"&gt;</span><span class="badge ${this.isMinor ? "badge-accent" : "badge-neutral"}">${this.isMinor ? "DPDP <18 GUARDIAN LOCK" : "ADULT 18+"}</span></div><form class="stack"><div class="grid-2"><label class="field">Applicant Full Name<input name="fullName" required minlength="2" /></label><label class="field">Age Band<select name="ageBand"><option value="8_to_12" selected>8–12 (Minor &lt;18)</option><option value="13_to_17">13–17 (Minor &lt;18)</option><option value="18_to_35">18+ (Adult)</option></select></label></div>${guardianBlock}<button type="submit" class="btn">Submit Enrollment</button>${this.statusMessage ? `<div class="item" role="status">${esc(this.statusMessage)}</div>` : ""}${this.errorMessage ? `<div class="item" role="alert">${esc(this.errorMessage)}</div>` : ""}</form><div class="footer-attr"><span>POST /connect/v1/tenants/${tenant}/enrollments</span><span>Idempotency-Key Protected</span></div></section>`;
  }
}

export class GodhaBeltVerifyElement extends BaseElement {
  static get observedAttributes() { return ["tenant", "did-web", "api-key", "base-url", "locale"]; }
  constructor() {
    super();
    this.result = null;
    this.offlineReport = null;
    this.errorMessage = "";
  }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
  }
  setVerificationResult(result) {
    this.result = result;
    this.offlineReport = null;
    this.errorMessage = "";
    this.render();
  }
  inspectOfflineVcJson(rawJson) {
    this.offlineReport = inspectOfflineFoliumCredential(rawJson);
    this.render();
    return this.offlineReport;
  }
  async verifyCode(code) {
    const clean = String(code ?? "").trim();
    if (!EXACT_CERTIFICATE_CODE_RE.test(clean)) {
      this.errorMessage = "Exact certificate code required; wildcards or name searches are prohibited.";
      this.result = null;
      this.render();
      return { status: 400 };
    }
    const resp = await createClientFromElement(this).verifyCredentialByExactCode(clean);
    this.result = resp.data;
    this.errorMessage = "";
    this.render();
    return resp;
  }
  render() {
    if (!this.shadowRoot) return;
    const tenant = esc(this.getAttribute("tenant") || "puliyanmakkal-shotokan");
    let body = `<div class="item"><p class="muted">Enter an exact certificate code to verify dual-key ratified credentials.</p></div>`;
    if (this.errorMessage) {
      body = `<div class="item" role="alert"><span class="badge badge-danger">REJECTED</span><p class="muted">${esc(this.errorMessage)}</p></div>`;
    } else if (this.offlineReport) {
      const r = this.offlineReport;
      body = `<div class="item"><span class="badge ${r.validStructure ? "badge-verified" : "badge-danger"}">${r.validStructure ? "OFFLINE FOLIUM VC 2.0 VERIFIED" : "INVALID VC BUNDLE"}</span><div class="meta-row"><span>Issuer</span><strong class="mono">${esc(r.issuerDid)}</strong></div><div class="meta-row"><span>Holder</span><strong>${esc(r.holderDisplayName)}</strong></div></div>`;
    } else if (this.result) {
      const r = this.result;
      if (r.status === "REVOKED") {
        body = `<div class="item" role="status"><span class="badge badge-danger">REVOKED · W3C BITSTRING STATUS LIST</span><h3 class="title">${esc(r.certificateCode)}</h3><p class="muted">Reason: ${esc(r.revocationReasonCode || "Revoked by issuing association")}</p></div>`;
      } else if (r.status === "NOT_FOUND") {
        body = `<div class="item" role="status"><span class="badge badge-neutral">NOT FOUND</span><p class="muted">No ratified credential matched ${esc(r.certificateCode)}.</p></div>`;
      } else {
        body = `<div class="item" role="status"><div class="row"><span class="badge badge-verified">VALID · RATIFIED [T]</span><span class="badge badge-accent">${esc(r.displayNameMode || "InitialsOnly")}</span></div><h3 class="title">${esc(r.rankOrAwardTitle)}</h3><div class="meta-row"><span>Holder</span><strong>${esc(r.displayName)}</strong></div><div class="meta-row"><span>Issuer DID</span><strong class="mono">${esc(r.issuerDidWeb)}</strong></div><div class="meta-row"><span>Ledger Root</span><strong class="mono">${esc(r.ledgerRootSha256)}</strong></div></div>`;
      }
    }
    this.shadowRoot.innerHTML = `<style>${WIDGET_BASE_CSS}</style><section class="panel" aria-label="Exact-Code Belt Verification"><div class="eyebrow"><span>&lt;godha-belt-verify tenant="${tenant}"&gt; · EXACT CODE ONLY</span><span class="badge badge-verified">FOLIUM W3C VC 2.0</span></div><div class="stack">${body}</div><div class="footer-attr"><span>Zero Name Search · Zero Private PII</span><span>W3C Bitstring Status List</span></div></section>`;
  }
}

export class GodhaTournamentBracketElement extends BaseElement {
  static get observedAttributes() { return ["tenant", "event", "api-key", "base-url"]; }
  constructor() {
    super();
    this.bracket = null;
  }
  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
    if (this.getAttribute("auto-fetch") !== "false" && typeof globalThis.fetch === "function") {
      void this.refresh();
    }
  }
  setBracket(bracket) {
    this.bracket = bracket;
    this.render();
  }
  async refresh() {
    const eventId = this.getAttribute("event");
    if (!eventId) return;
    try {
      const { status, data } = await createClientFromElement(this).getTournamentBrackets(eventId);
      if (status === 200 && data) {
        this.bracket = data;
        this.render();
      }
    } catch { /* resilient offline fallback */ }
  }
  render() {
    if (!this.shadowRoot) return;
    const tenant = esc(this.getAttribute("tenant") || "puliyanmakkal-shotokan");
    const content = this.bracket
      ? `<div class="stack"><div class="row"><h3 class="title">${esc(this.bracket.eventTitle)}</h3><span class="badge badge-verified">${esc(this.bracket.lifecycleState)}</span></div>${(this.bracket.divisions || []).map((d) => `<div class="item"><div class="eyebrow"><span>${esc(d.divisionTitle)}</span><span class="badge badge-neutral">${esc(d.format)}</span></div>${(d.standings || []).map((st) => `<div class="meta-row"><span>#${esc(st.rank)} ${esc(st.displayName)}</span><strong class="mono">${esc(st.scoreDisplay)} · ${esc(st.statusLabel)}</strong></div>`).join("")}</div>`).join("")}</div>`
      : `<div class="item"><p class="muted">Provide an event attribute to render live fixed-point tournament standings.</p></div>`;
    this.shadowRoot.innerHTML = `<style>${WIDGET_BASE_CSS}</style><section class="panel" aria-label="Tournament Brackets"><div class="eyebrow"><span>&lt;godha-tournament-bracket tenant="${tenant}"&gt;</span><span class="badge badge-verified">FIXED-POINT LEDGER</span></div>${content}<div class="footer-attr"><span>Zero Float Rounding</span><span>Godha Connect</span></div></section>`;
  }
}

export const GODHA_WIDGET_TAG_MAP = Object.freeze({
  "godha-dojo-finder": GodhaDojoFinderElement,
  "godha-batch-schedule": GodhaBatchScheduleElement,
  "godha-enrollment-form": GodhaEnrollmentFormElement,
  "godha-belt-verify": GodhaBeltVerifyElement,
  "godha-tournament-bracket": GodhaTournamentBracketElement,
});

export function registerGodhaConnectWidgets(registry = globalThis.customElements) {
  if (!registry) return [];
  const registered = [];
  for (const [tag, ctor] of Object.entries(GODHA_WIDGET_TAG_MAP)) {
    if (!registry.get(tag)) {
      registry.define(tag, ctor);
      registered.push(tag);
    }
  }
  return registered;
}
