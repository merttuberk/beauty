"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { HALLS, hallBySlug, CHROME } from "@/lib/halls";
import { LANGS, LANG_LABEL } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";

const UF = "var(--font-unbounded), sans-serif";

export function WorldPage({ slug }: { slug: string }) {
  const { t, lang, setLang } = useLang();
  const hall = hallBySlug(slug);
  const [reveal, setReveal] = useState(50);
  const [form, setForm] = useState({ name: "", phone: "", service: "", when: "" });
  const [sent, setSent] = useState(false);

  if (!hall) return null;
  const th = hall.theme;

  const rootStyle: CSSProperties = {
    ["--bg" as string]: th.bg,
    ["--surface" as string]: th.surface,
    ["--fg" as string]: th.fg,
    ["--muted" as string]: th.muted,
    ["--accent" as string]: th.accent,
    ["--accentText" as string]: th.accentText,
    ["--line" as string]: th.line,
    minHeight: "100vh",
    background: "var(--bg)",
    color: "var(--fg)",
    fontFamily: "var(--font-manrope), system-ui, sans-serif",
  };

  return (
    <div style={rootStyle}>
      {/* NAV */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "var(--surface)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "0 30px",
            height: 66,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12.5,
                fontWeight: 600,
                color: "var(--muted)",
                textDecoration: "none",
                letterSpacing: "0.02em",
              }}
            >
              <span aria-hidden>←</span>
              <span className="wp-backtext">{t(CHROME.allHalls)}</span>
            </Link>
            <span style={{ width: 1, height: 22, background: "var(--line)" }} />
            <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" aria-hidden style={{ height: 26, width: "auto", display: "block" }} />
              <span style={{ fontFamily: UF, fontWeight: 500, fontSize: 12.5, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
                Luminelle Beauty House
              </span>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div className="wp-navlinks" style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <a href="#services" style={navLink}>{t(CHROME.nServices)}</a>
              <a href="#team" style={navLink}>{t(CHROME.nTeam)}</a>
              <a href="#gallery" style={navLink}>{t(CHROME.nGallery)}</a>
              <a href="#contact" style={navLink}>{t(CHROME.nContact)}</a>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 2 }} role="group" aria-label="Dil / Language">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={l === lang}
                  style={{
                    appearance: "none",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    padding: "5px 7px",
                    font: "inherit",
                    fontSize: 12.5,
                    fontWeight: l === lang ? 700 : 600,
                    letterSpacing: "0.04em",
                    color: l === lang ? "var(--accent)" : "var(--muted)",
                  }}
                >
                  {LANG_LABEL[l]}
                </button>
              ))}
            </div>
            <a
              href="#booking"
              style={{
                padding: "10px 20px",
                borderRadius: 100,
                background: "var(--accent)",
                color: "var(--accentText)",
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "none",
                letterSpacing: "0.01em",
              }}
            >
              {t(CHROME.book)}
            </a>
          </div>
        </div>

        {/* Hall switcher */}
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
            padding: "0 30px 12px",
            display: "flex",
            alignItems: "center",
            gap: 9,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.06em", marginRight: 4 }}>
            {t(CHROME.hall)}:
          </span>
          {HALLS.map((h) => {
            const active = h.slug === slug;
            return (
              <Link
                key={h.slug}
                href={`/${h.slug}`}
                style={{
                  background: active ? "var(--fg)" : "transparent",
                  color: active ? "var(--bg)" : "var(--muted)",
                  border: `1px solid ${active ? "var(--fg)" : "var(--line)"}`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "6px 13px",
                  borderRadius: 100,
                  fontSize: 12,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <span style={{ background: h.dotAccent, width: 7, height: 7, borderRadius: "50%" }} />
                {t(h.navLabel)}
              </Link>
            );
          })}
        </div>
      </div>

      {/* HERO */}
      <div
        className="wp-hero"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "66px 30px 40px",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span
            style={{
              alignSelf: "flex-start",
              padding: "7px 15px",
              borderRadius: 100,
              border: "1px solid var(--line)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            {t(hall.eyebrow)}
          </span>
          <h1
            style={{
              fontFamily: UF,
              fontWeight: 600,
              fontSize: "clamp(38px, 4.4vw, 66px)",
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            {t(hall.title1)}
            <br />
            <span style={{ color: "var(--accent)" }}>{t(hall.title2)}</span>
          </h1>
          <p style={{ maxWidth: 460, fontSize: 16, lineHeight: 1.6, color: "var(--muted)", margin: 0 }}>
            {t(hall.subtitle)}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 4 }}>
            <a href="#booking" style={btnAccent}>{t(CHROME.bookOnline)}</a>
            <a href="#services" style={btnLine}>{t(CHROME.priceList)}</a>
          </div>
          <div
            style={{
              display: "flex",
              gap: 34,
              marginTop: 14,
              paddingTop: 24,
              borderTop: "1px solid var(--line)",
              flexWrap: "wrap",
            }}
          >
            {hall.stats.map((s, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontFamily: UF, fontWeight: 500, fontSize: 30, lineHeight: 1 }}>{s.num}</span>
                <span style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.02em" }}>{t(s.label)}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="wp-heromedia"
          style={{
            position: "relative",
            aspectRatio: "4 / 5",
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid var(--line)",
          }}
        >
          <Image
            src={hall.heroImg}
            alt={t(hall.eyebrow)}
            fill
            priority
            sizes="(max-width: 880px) 100vw, 46vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>

      {/* SERVICES */}
      <div id="services" style={{ maxWidth: 1240, margin: "0 auto", padding: "56px 30px", scrollMarginTop: 80 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 20, marginBottom: 36, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={kicker}>{t(CHROME.priceKicker)}</span>
            <h2 style={h2}>{t(CHROME.priceTitle)}</h2>
          </div>
          <span style={{ fontSize: 13, color: "var(--muted)", maxWidth: 300 }}>{t(CHROME.priceNote)}</span>
        </div>
        <div className="wp-svc-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 56px" }}>
          {hall.services.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 14, padding: "20px 0", borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{t(s.name)}</span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{t(s.desc)}</span>
              </div>
              <span style={{ flex: 1, borderBottom: "1px dotted var(--line)", alignSelf: "flex-end", marginBottom: 6, minWidth: 16 }} />
              <span style={{ fontFamily: UF, fontWeight: 400, fontSize: 16, whiteSpace: "nowrap", color: "var(--fg)" }}>{t(s.price)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* TEAM */}
      <div id="team" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", scrollMarginTop: 66 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "56px 30px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
            <span style={kicker}>{t(CHROME.teamKicker)}</span>
            <h2 style={h2}>{t(CHROME.teamTitle)}</h2>
          </div>
          <div className="wp-team" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
            {hall.team.map((m, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ position: "relative", aspectRatio: "1 / 1", borderRadius: 16, overflow: "hidden", border: "1px solid var(--line)" }}>
                  <Image src={m.img} alt={t(m.name)} fill sizes="(max-width: 640px) 100vw, 380px" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <span style={{ fontFamily: UF, fontWeight: 400, fontSize: 20 }}>{t(m.name)}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{t(m.role)}</span>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{t(m.tag)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GALLERY / BEFORE-AFTER */}
      <div id="gallery" style={{ maxWidth: 1240, margin: "0 auto", padding: "56px 30px", scrollMarginTop: 66 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
          <span style={kicker}>{t(CHROME.worksKicker)}</span>
          <h2 style={h2}>{t(CHROME.worksTitle)}</h2>
        </div>
        <div className="wp-works" style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 24, alignItems: "start" }}>
          <div style={{ position: "relative", aspectRatio: "16 / 11", borderRadius: 18, overflow: "hidden", border: "1px solid var(--line)", userSelect: "none" }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <Image src={hall.works[0].img} alt={t(CHROME.after)} fill sizes="(max-width: 880px) 100vw, 620px" style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", inset: 0, borderRight: "2px solid var(--accent)", clipPath: `inset(0 ${100 - reveal}% 0 0)`, overflow: "hidden" }}>
              <Image src={hall.works[1].img} alt={t(CHROME.before)} fill sizes="(max-width: 880px) 100vw, 620px" style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", top: 0, bottom: 0, width: 2, background: "var(--accent)", pointerEvents: "none", transform: "translateX(-1px)", left: `${reveal}%` }} />
            <div style={{ position: "absolute", top: "50%", left: `${reveal}%`, width: 38, height: 38, borderRadius: "50%", background: "var(--accent)", color: "var(--accentText)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, transform: "translate(-50%, -50%)", pointerEvents: "none", boxShadow: "0 4px 14px rgba(0,0,0,0.25)" }}>⇄</div>
            <span style={{ position: "absolute", left: 14, top: 12, padding: "5px 11px", borderRadius: 100, background: "rgba(0,0,0,0.55)", color: "#fff", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>{t(CHROME.before)}</span>
            <span style={{ position: "absolute", right: 14, top: 12, padding: "5px 11px", borderRadius: 100, background: "var(--accent)", color: "var(--accentText)", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em" }}>{t(CHROME.after)}</span>
            <input type="range" min={0} max={100} value={reveal} onChange={(e) => setReveal(+e.target.value)} aria-label={t(CHROME.worksTitle)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "ew-resize", margin: 0 }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--muted)", margin: 0 }}>{t(CHROME.sliderHint)}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {hall.works.map((w, i) => (
                <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", borderRadius: 12, overflow: "hidden", border: "1px solid var(--line)", display: "flex", alignItems: "flex-end", padding: 11 }}>
                  <Image src={w.img} alt={t(w.label)} fill sizes="(max-width: 880px) 50vw, 220px" style={{ objectFit: "cover" }} />
                  <span style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.55), transparent 55%)" }} />
                  <span style={{ position: "relative", fontSize: 11, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{t(w.label)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOOKING */}
      <div id="booking" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", scrollMarginTop: 66 }}>
        <div className="wp-book" style={{ maxWidth: 1240, margin: "0 auto", padding: "60px 30px", display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "start" }}>
          <div className="wp-book-info" style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 150 }}>
            <span style={kicker}>{t(CHROME.bookKicker)}</span>
            <h2 style={{ ...h2, lineHeight: 1.02 }}>{t(CHROME.bookTitle1)}<br />{t(CHROME.bookTitle2)}</h2>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: 320 }}>{t(CHROME.bookLead)}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>📞 {hall.phone}</span>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>🕒 {t(hall.hours)}</span>
            </div>
          </div>

          {sent ? (
            <div style={{ borderRadius: 18, border: "1px solid var(--line)", background: "var(--bg)", padding: 34, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--accent)", color: "var(--accentText)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700 }}>✓</div>
              <h3 style={{ fontFamily: UF, fontWeight: 500, fontSize: 26, margin: "6px 0 0" }}>{t(CHROME.sentTitle)}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: 360 }}>{t(CHROME.sentBody)}</p>
              <button type="button" onClick={() => { setSent(false); setForm({ name: "", phone: "", service: "", when: "" }); }} style={{ ...btnLine, cursor: "pointer", background: "transparent", marginTop: 6 }}>
                {t(CHROME.sentAgain)}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              style={{ borderRadius: 18, border: "1px solid var(--line)", background: "var(--bg)", padding: 34, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}
              className="wp-form"
            >
              <label style={field}>
                <span style={fieldLbl}>{t(CHROME.fName)}</span>
                <input required placeholder={t(CHROME.fNamePh)} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={input} />
              </label>
              <label style={field}>
                <span style={fieldLbl}>{t(CHROME.fPhone)}</span>
                <input required type="tel" placeholder={t(CHROME.fPhonePh)} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={input} />
              </label>
              <label style={{ ...field, gridColumn: "1 / -1" }}>
                <span style={fieldLbl}>{t(CHROME.fService)}</span>
                <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} style={input}>
                  <option value="" disabled>{t(CHROME.fServicePh)}</option>
                  {hall.services.map((s, i) => (
                    <option key={i} value={t(s.name)}>{t(s.name)}</option>
                  ))}
                </select>
              </label>
              <label style={{ ...field, gridColumn: "1 / -1" }}>
                <span style={fieldLbl}>{t(CHROME.fWhen)}</span>
                <input required placeholder={t(CHROME.fWhenPh)} value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })} style={input} />
              </label>
              <button type="submit" style={{ gridColumn: "1 / -1", marginTop: 6, padding: 15, borderRadius: 12, border: "none", background: "var(--accent)", color: "var(--accentText)", fontSize: 15, fontWeight: 700, cursor: "pointer", letterSpacing: "0.01em" }}>
                {t(CHROME.fSubmit)}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* CONTACT */}
      <div id="contact" style={{ maxWidth: 1240, margin: "0 auto", padding: "60px 30px", scrollMarginTop: 66 }}>
        <div className="wp-contacts" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "stretch" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={kicker}>{t(CHROME.contactKicker)}</span>
              <h2 style={h2}>{t(CHROME.contactTitle)}</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <ContactRow label={t(CHROME.cAddress)} value={t(hall.address)} />
              <ContactRow label={t(CHROME.cPhone)} value={hall.phone} />
              <ContactRow label={t(CHROME.cHours)} value={t(hall.hours)} />
              <ContactRow label={t(CHROME.cInsta)} value={hall.insta} accent />
            </div>
          </div>
          <div style={{ minHeight: 320, borderRadius: 18, overflow: "hidden", border: "1px solid var(--line)" }}>
            <iframe
              title={t(CHROME.contactTitle)}
              src="https://www.openstreetmap.org/export/embed.html?bbox=29.045%2C40.970%2C29.075%2C40.988&layer=mapnik&marker=40.979%2C29.060"
              style={{ width: "100%", height: "100%", minHeight: 320, border: 0, display: "block" }}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ background: "var(--surface)", borderTop: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "40px 30px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" aria-hidden style={{ height: 24, width: "auto", display: "block" }} />
            <span style={{ fontFamily: UF, fontWeight: 500, fontSize: 13.5, letterSpacing: "0.06em" }}>Luminelle Beauty House</span>
            <span style={{ fontSize: 13, color: "var(--muted)", marginLeft: 6 }}>· {t(hall.hallWord)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Link href="/" style={footLink}>{t(CHROME.fAllHalls)}</Link>
            <a href="#services" style={footLink}>{t(CHROME.nServices)}</a>
            <a href="#booking" style={footLink}>{t(CHROME.fBooking)}</a>
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>© 2026 Beauty House</span>
        </div>
      </div>
    </div>
  );
}

function ContactRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>{label}</span>
      <span style={{ fontSize: 17, fontWeight: 600, color: accent ? "var(--accent)" : undefined }}>{value}</span>
    </div>
  );
}

const navLink: CSSProperties = { fontSize: 13, fontWeight: 500, color: "var(--muted)", textDecoration: "none" };
const footLink: CSSProperties = { fontSize: 13, color: "var(--muted)", textDecoration: "none" };
const kicker: CSSProperties = { fontSize: 12, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" };
const h2: CSSProperties = { fontFamily: UF, fontWeight: 500, fontSize: "clamp(28px, 3.2vw, 44px)", lineHeight: 1, margin: 0 };
const btnAccent: CSSProperties = { padding: "14px 26px", borderRadius: 100, background: "var(--accent)", color: "var(--accentText)", fontSize: 14, fontWeight: 700, textDecoration: "none" };
const btnLine: CSSProperties = { padding: "14px 26px", borderRadius: 100, border: "1px solid var(--line)", color: "var(--fg)", fontSize: 14, fontWeight: 600, textDecoration: "none" };
const field: CSSProperties = { display: "flex", flexDirection: "column", gap: 8 };
const fieldLbl: CSSProperties = { fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", color: "var(--muted)" };
const input: CSSProperties = { padding: "13px 15px", borderRadius: 11, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--fg)", fontSize: 14, outline: "none", width: "100%" };
