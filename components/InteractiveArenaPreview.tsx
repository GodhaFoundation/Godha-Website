// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

'use client';

import { useState } from 'react';
import {
  PREVIEW_DATA,
  PREVIEW_LANGUAGES,
  PREVIEW_MODES,
  type PreviewLang,
  type PreviewMode,
} from '@/lib/godha-showcase';

export function InteractiveArenaPreview() {
  const [mode, setMode] = useState<PreviewMode>('escores');
  const [lang, setLang] = useState<PreviewLang>('en');

  const activeEntry = PREVIEW_DATA[mode][lang];

  return (
    <div className="glass-card p-6 md:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-2" role="tablist" aria-label="Showcase preview mode">
          {PREVIEW_MODES.map((item) => {
            const isSelected = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-mode={item.id}
                data-active={isSelected}
                className="seg-btn"
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex flex-wrap gap-2" role="group" aria-label="Coaching language preview">
          {PREVIEW_LANGUAGES.map((item) => {
            const isSelected = lang === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                data-lang={item.id}
                data-active={isSelected}
                className="seg-btn"
                onClick={() => setLang(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="previewStage"
        dir={activeEntry.dir}
        className="rounded-xl border border-[var(--border)] bg-[var(--card-elevated)] p-5 md:p-6"
      >
        <p className="eyebrow text-volt">{activeEntry.eyebrow}</p>
        <h3 className="mb-2 text-xl font-bold tracking-tight text-[var(--text)] md:text-2xl">
          {activeEntry.title}
        </h3>
        <p className="mb-4 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
          {activeEntry.body}
        </p>
        <p className="mono-meta">{activeEntry.meta}</p>
      </div>
    </div>
  );
}
