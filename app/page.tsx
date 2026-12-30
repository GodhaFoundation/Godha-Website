// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

import Image from 'next/image';
import { InteractiveArenaPreview } from '@/components/InteractiveArenaPreview';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CORE_PILLARS, RULE_PACKS } from '@/lib/godha-showcase';

export default function HomePage() {
  return (
    <>
      <header className="site-header glass-surface">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[var(--text)] no-underline"
            aria-label="Godha Home"
          >
            <span className="godha-logo-slot">
              <Image
                src="/brand/godha-logo.svg"
                alt="Godha concentric arena emblem"
                width={28}
                height={28}
                priority
              />
            </span>
            <span className="text-base font-bold tracking-tight">Godha</span>
            <span className="text-sm font-semibold text-volt" lang="ml">
              ഗോദ
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            <a href="#pillars" className="text-sm font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text)]">
              Training &amp; Lab
            </a>
            <a href="#preview" className="text-sm font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text)]">
              Escores 10.9
            </a>
            <a href="#connect" className="text-sm font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text)]">
              Godha Connect
            </a>
            <a href="#rule-packs" className="text-sm font-medium text-[var(--text-secondary)] no-underline hover:text-[var(--text)]">
              Rule Packs
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a href="#availability" className="btn btn-primary">
              Architecture
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6">
        <section id="top" className="pt-16 pb-12 text-center md:pt-20 md:pb-14">
          <div className="mb-5 flex flex-wrap justify-center gap-2.5">
            <span className="badge badge-verified">100% OFFLINE RANGE ENGINE</span>
            <span className="badge badge-volt">ESCORES ISSF 10.9 + INNER-TEN X</span>
            <span className="badge badge-crimson">MEMKERNEL U &gt; T &gt; A · FOLIUM VC 2.0</span>
          </div>

          <h1 className="mx-auto mb-5 max-w-4xl text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl md:text-6xl md:leading-[1.06]">
            Achieve beyond
            <br />
            your imagination.
          </h1>

          <p className="mx-auto mb-8 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
            Godha unites physical Sports Training Centres, on-device AI biomechanics coaching across
            22 Indian languages, Escores-grade precision championship operations, and the Godha
            Connect partner federation platform — offline by default, hash-chained for fair play,
            and anchored into Folium verified athletic portfolios.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a href="#preview" className="btn btn-primary btn-lg">
              Inspect Telemetry &amp; Connect Preview
            </a>
            <a href="#rule-packs" className="btn btn-subtle btn-lg">
              View Multi-Sport Rule Packs →
            </a>
          </div>
        </section>

        <section id="pillars" aria-label="Core Ecosystem Pillars" className="mb-8 grid gap-4 md:grid-cols-2">
          {CORE_PILLARS.map((pillar) => {
            const cardTone =
              pillar.tone === 'volt'
                ? 'card-volt'
                : pillar.tone === 'crimson'
                  ? 'card-crimson'
                  : 'card-verified';
            const eyebrowTone =
              pillar.tone === 'volt'
                ? 'text-volt'
                : pillar.tone === 'crimson'
                  ? 'text-crimson'
                  : 'text-verified';
            return (
              <article key={pillar.id} className={`glass-card ${cardTone} p-6`}>
                <p className={`eyebrow ${eyebrowTone}`}>{pillar.eyebrow}</p>
                <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--text)]">
                  {pillar.title}
                </h2>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] md:text-[0.95rem]">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </section>

        <section id="preview" aria-label="Interactive Championship and Connect Preview" className="mb-8">
          <InteractiveArenaPreview />
        </section>

        <section id="connect" aria-label="Godha Connect Partner Platform" className="glass-card card-verified mb-8 p-6 md:p-7">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="eyebrow text-verified">GODHA CONNECT · PARTNER FEDERATIONS &amp; DOJOS</p>
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-[var(--text)]">
                Built for External Academies Without Exposing Athlete Data
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                Partner associations and dojos connect their public websites via themeable Shadow DOM
                Web Components (<code className="font-mono text-[var(--text)]">&lt;godha-dojo-finder&gt;</code>,{' '}
                <code className="font-mono text-[var(--text)]">&lt;godha-batch-schedule&gt;</code>,{' '}
                <code className="font-mono text-[var(--text)]">&lt;godha-enrollment-form&gt;</code>,{' '}
                <code className="font-mono text-[var(--text)]">&lt;godha-belt-verify&gt;</code>,{' '}
                <code className="font-mono text-[var(--text)]">&lt;godha-tournament-bracket&gt;</code>) backed by
                exact-code verification, India DPDP Act 2023 minor (&lt;18){' '}
                <code className="font-mono text-[var(--text)]">InitialsOnly</code> privacy defaults, and
                dual-key RFC 8032 Ed25519 (<code className="font-mono text-[var(--text)]">eddsa-jcs-2022</code>)
                W3C VC 2.0 credentials verified offline in Folium.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card-elevated)] p-4">
              <span className="badge badge-verified w-fit">DUAL-KEY ED25519 · eddsa-jcs-2022</span>
              <span className="badge badge-volt w-fit">DPDP &lt;18 INITIALSONLY DEFAULT</span>
              <span className="badge w-fit">W3C BITSTRING STATUS LIST v1.0</span>
              <span className="badge badge-crimson w-fit">ZERO STUDENT DIRECTORY LEAKS</span>
            </div>
          </div>
        </section>

        <section id="rule-packs" aria-label="Pluggable Multi-Sport Rule Packs" className="glass-card mb-8 p-6 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="badge badge-verified mb-3">[U] PLUGGABLE SPORT RULE PACKS</span>
              <h2 id="folium" className="mb-2 text-2xl font-bold tracking-tight text-[var(--text)]">
                India First → Global Multi-Sport Precision
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                Engineered as a local-first cross-platform application (
                <code className="font-mono text-[var(--text)]">com.godha.app</code>, Snap{' '}
                <code className="font-mono text-[var(--text)]">godha</code>) using AES-256 SQLCipher
                append-only ledgers, deterministic integer fixed-point scoring, and NSA CNSA 2.0
                post-quantum security standards — 100% offline range operation by default.
              </p>
            </div>

            <div className="flex max-w-md flex-wrap gap-2">
              {RULE_PACKS.map((pack) => {
                const badgeClass =
                  pack.tone === 'volt'
                    ? 'badge badge-volt'
                    : pack.tone === 'crimson'
                      ? 'badge badge-crimson'
                      : pack.tone === 'verified'
                        ? 'badge badge-verified'
                        : 'badge';
                return (
                  <span key={pack.id} className={badgeClass} title={pack.discipline}>
                    {pack.id}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        <section id="availability" aria-label="Open Source and Release Status" className="glass-card mb-10 p-6">
          <p className="eyebrow text-verified">OPEN SOURCE · LOCAL-FIRST ARCHITECTURE</p>
          <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            Godha&apos;s local-first client application (
            <code className="font-mono text-[var(--text)]">GodhaFoundation/Godha</code>) and this
            showcase website are licensed under Apache-2.0. Official signed releases for macOS,
            Windows, Linux Snap (<code className="font-mono text-[var(--text)]">godha</code>), iOS,
            and Android (<code className="font-mono text-[var(--text)]">com.godha.app</code>) will
            publish exclusively after full platform verification, security attestation, and store
            signing.
          </p>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-7 text-center text-sm text-[var(--muted)]">
        <p className="m-0">
          Godha (<span lang="ml">ഗോദ</span>) · Achieve beyond your imagination. · Bundle ID:{' '}
          <code className="font-mono text-[var(--text-secondary)]">com.godha.app</code> · Ubuntu
          Snap: <code className="font-mono text-[var(--text-secondary)]">godha</code> · Local-First
          Sports Training &amp; Championship Ecosystem
        </p>
      </footer>
    </>
  );
}
