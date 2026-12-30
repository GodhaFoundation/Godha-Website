# `@godha/connect-widgets` & `@godha/connect-sdk` (v1)

Zero-dependency, framework-agnostic Shadow DOM Web Components (`< 25 KB` gzipped total) and WebCrypto SDK implementing **Godha Connect v1** (`docs/contracts/godha-connect-v1.openapi.yaml` & `docs/contracts/godha-connect-webhooks-v1.schema.json`).

## Included Custom Elements
1. `<godha-dojo-finder>` — Interactive multi-branch dojo/centre directory (`GET /connect/v1/tenants/{slug}/branches`).
2. `<godha-batch-schedule>` — Filterable weekly timetable (`GET /connect/v1/tenants/{slug}/schedules`).
3. `<godha-enrollment-form>` — Trial/admission/grading intake with mandatory India DPDP Act 2023 `<18` Guardian Consent Gate defaulting to `InitialsOnly` (`POST /connect/v1/tenants/{slug}/enrollments`).
4. `<godha-belt-verify>` — Exact-code ONLY cryptographic belt & championship credential verification + offline `.folium-vc.json` W3C VC 2.0 bundle inspection (`GET /connect/v1/tenants/{slug}/credentials/verify/{certificateCode}`).
5. `<godha-tournament-bracket>` — Published fixed-point Kata/Kumite & Escores `10.9` tournament standings (`GET /connect/v1/tenants/{slug}/tournaments/{eventId}/brackets`).

## Brand Isolation Guarantee
Every component renders inside an isolated Shadow DOM styled **100% through `--godha-*` CSS custom properties** with neutral accessible fallbacks — zero Godha Kinetic Volt colors leak onto partner websites (Astro 5, Next.js, plain HTML, etc.).
