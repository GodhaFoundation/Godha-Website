// SPDX-License-Identifier: MIT
// Copyright 2026 Godha / Innvt contributors.

/**
 * Shared Shadow DOM stylesheet for @godha/connect-widgets.
 * Styled 100% via --godha-* CSS custom properties with neutral WCAG AA/AAA fallbacks.
 * Zero Godha Kinetic Volt colors leak onto partner host websites.
 */
export const WIDGET_BASE_CSS = `
:host{display:block;font-family:var(--godha-font-sans,system-ui,-apple-system,sans-serif);color:var(--godha-text,#111827);box-sizing:border-box}
*,*::before,*::after{box-sizing:border-box}
.panel{background:var(--godha-surface-card,#f8fafc);border:1px solid var(--godha-border,rgba(15,23,42,.16));border-radius:var(--godha-radius,12px);padding:20px}
.eyebrow{font-family:var(--godha-font-mono,ui-monospace,monospace);font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--godha-eyebrow,#475569);margin:0 0 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.badge{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;font-family:var(--godha-font-mono,ui-monospace,monospace);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border:1px solid var(--godha-border,rgba(15,23,42,.18))}
.badge-verified{background:var(--godha-verified-soft,rgba(4,120,87,.1));color:var(--godha-verified,#047857);border-color:var(--godha-verified,#047857)}
.badge-accent{background:var(--godha-accent-soft,rgba(30,64,175,.1));color:var(--godha-accent,#1e40af);border-color:var(--godha-accent,#1e40af)}
.badge-danger{background:var(--godha-danger-soft,rgba(185,28,28,.1));color:var(--godha-danger,#b91c1c);border-color:var(--godha-danger,#b91c1c)}
.badge-neutral{background:var(--godha-surface-elevated,#e2e8f0);color:var(--godha-text-secondary,#334155)}
.item{background:var(--godha-surface-elevated,#f1f5f9);border:1px solid var(--godha-border,rgba(15,23,42,.14));border-radius:10px;padding:12px 14px}
.item.active{background:var(--godha-accent-soft,rgba(30,64,175,.08));border-color:var(--godha-accent,#1e40af)}
.title{margin:0 0 4px;font-size:15px;font-weight:700;color:var(--godha-text,#111827)}
.muted{margin:0;font-size:13px;line-height:1.5;color:var(--godha-text-secondary,#475569)}
.mono{font-family:var(--godha-font-mono,ui-monospace,monospace);font-size:11px}
.stack{display:flex;flex-direction:column;gap:10px}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
label.field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:700;color:var(--godha-text-secondary,#334155)}
input,select,textarea{min-height:44px;padding:9px 12px;border-radius:8px;border:1px solid var(--godha-border,rgba(15,23,42,.22));background:var(--godha-surface,#fff);color:var(--godha-text,#111827);font:inherit;font-size:14px;width:100%}
input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:2px solid var(--godha-accent,#1e40af);outline-offset:2px}
button.btn{min-height:44px;padding:0 18px;border-radius:var(--godha-radius-button,8px);border:1px solid transparent;background:var(--godha-accent,#1e40af);color:var(--godha-accent-ink,#fff);font-family:var(--godha-font-mono,ui-monospace,monospace);font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
button.btn:hover{background:var(--godha-accent-hover,#1d4ed8)}
button.btn-outline{background:transparent;color:var(--godha-text,#111827);border-color:var(--godha-border,rgba(15,23,42,.28))}
.consent-gate{background:var(--godha-accent-soft,rgba(30,64,175,.07));border:1.5px solid var(--godha-accent,#1e40af);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px}
.meta-row{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--godha-border,rgba(15,23,42,.1));font-size:12.5px;flex-wrap:wrap}
.footer-attr{margin-top:14px;padding-top:10px;border-top:1px solid var(--godha-border,rgba(15,23,42,.12));display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-family:var(--godha-font-mono,ui-monospace,monospace);font-size:10px;color:var(--godha-text-muted,#64748b)}
`;
