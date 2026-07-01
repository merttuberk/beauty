"use client";

import { LANGS, LANG_LABEL, UI } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";

/** Segmented TR / EN / RU control. Inherits color from its world via currentColor. */
export function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t(UI.langAria)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "2px",
        padding: "3px",
        border: "1px solid color-mix(in oklab, currentColor 22%, transparent)",
        borderRadius: "999px",
      }}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            style={{
              appearance: "none",
              border: "none",
              cursor: "pointer",
              padding: "5px 11px",
              borderRadius: "999px",
              font: "inherit",
              fontSize: "0.72rem",
              fontWeight: active ? 600 : 500,
              letterSpacing: "0.06em",
              lineHeight: 1,
              color: active ? "var(--brass-deep)" : "currentColor",
              background: active
                ? "color-mix(in oklab, var(--brass) 26%, transparent)"
                : "transparent",
              opacity: active ? 1 : 0.72,
              transition: "opacity 0.25s var(--ease-quint), background 0.25s",
            }}
          >
            {LANG_LABEL[l]}
          </button>
        );
      })}
    </div>
  );
}
