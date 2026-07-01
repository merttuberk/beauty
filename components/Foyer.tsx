"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { WORLDS, UI, type Temp, type World } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

const TEMP_SURFACE: Record<Temp, string> = {
  barber: "var(--barber)",
  salon: "var(--salon)",
  beauty: "var(--cream)",
};
const TEMP_TEXT: Record<Temp, string> = {
  barber: "var(--chalk)",
  salon: "var(--ink)",
  beauty: "var(--ink)",
};

type Nav = { href: string; temp: Temp; name: string; x: number; y: number };

function delay(ms: number): CSSProperties {
  return { ["--delay" as string]: `${ms}ms` } as CSSProperties;
}

export function Foyer() {
  const { t } = useLang();
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const [nav, setNav] = useState<Nav | null>(null);

  useEffect(() => {
    WORLDS.forEach((w) => router.prefetch(`/${w.slug}`));
  }, [router]);

  useEffect(() => {
    if (!nav) return;
    const el = overlayRef.current;
    if (!el) {
      router.push(nav.href);
      return;
    }
    const { x, y } = nav;
    const r =
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ) + 48;
    el.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    el.style.transition = "none";
    void el.offsetWidth; // commit the start frame
    el.style.transition = "clip-path 720ms var(--ease-expo)";
    el.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;

    const done = () => router.push(nav.href);
    el.addEventListener("transitionend", done, { once: true });
    const safety = window.setTimeout(done, 950);
    return () => {
      window.clearTimeout(safety);
      el.removeEventListener("transitionend", done);
    };
  }, [nav, router]);

  function reducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function enter(e: React.MouseEvent<HTMLAnchorElement>, world: World) {
    if (nav) return;
    if (reducedMotion()) return; // let the link navigate plainly
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    let x = e.clientX;
    let y = e.clientY;
    if (!x && !y) {
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    setNav({ href: `/${world.slug}`, temp: world.temp, name: t(world.name), x, y });
  }

  return (
    <main
      className="grain"
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding:
            "clamp(18px, 3vw, 30px) clamp(20px, 5vw, 48px) clamp(28px, 4vw, 44px)",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        <header
          className="reveal"
          style={{
            ...delay(0),
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <Wordmark />
          <LanguageSwitcher />
        </header>

        <section
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            margin: "clamp(38px, 8vh, 88px) 0 clamp(30px, 5vh, 54px)",
          }}
        >
          <p
            className="reveal"
            style={{
              ...delay(120),
              margin: 0,
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--brass-deep)",
            }}
          >
            {t(UI.welcome)}
          </p>
          <h1
            className="reveal"
            style={{
              ...delay(200),
              margin: "0.7rem 0 0",
              fontFamily: "var(--font-unbounded), sans-serif",
              fontSize: "clamp(2.1rem, 5.6vw, 3.9rem)",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "16ch",
            }}
          >
            {t(UI.headline)}
          </h1>
          <p
            className="reveal"
            style={{
              ...delay(300),
              margin: "1.15rem 0 0",
              maxWidth: "44ch",
              fontSize: "clamp(1rem, 1.5vw, 1.12rem)",
              lineHeight: 1.55,
              color: "var(--foyer-ink-soft)",
            }}
          >
            {t(UI.sub)}
          </p>
        </section>

        <nav
          aria-label={t(UI.headline)}
          className="foyer-doors"
          style={{ width: "100%" }}
        >
          {WORLDS.map((w, i) => (
            <div className="reveal" key={w.slug} style={delay(420 + i * 130)}>
              <Link
                href={`/${w.slug}`}
                className="door"
                data-temp={w.temp}
                onClick={(e) => enter(e, w)}
                aria-label={`${t(w.name)}. ${t(w.tagline)}`}
              >
                <span
                  className="door__img"
                  style={{ backgroundImage: `url(${w.image})` }}
                  aria-hidden
                />
                <span className="door__veil" aria-hidden />
                <span className="door__top">
                  <span className="door__service">{t(w.service)}</span>
                  <span className="door__index">{w.index}</span>
                </span>
                <h2 className="door__name">{t(w.name)}</h2>
                <p className="door__tag">{t(w.tagline)}</p>
                <span className="door__enter">
                  {t(UI.enter)}
                  <span className="door__enter-line" aria-hidden />
                </span>
              </Link>
            </div>
          ))}
        </nav>

        <footer
          className="reveal-fade"
          style={{
            ...delay(820),
            marginTop: "clamp(28px, 5vh, 52px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px 20px",
            fontSize: "0.82rem",
            color: "var(--foyer-ink-soft)",
          }}
        >
          <span style={{ letterSpacing: "0.02em" }}>{t(UI.hours)}</span>
          <span style={{ letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Luminelle Beauty House
          </span>
        </footer>
      </div>

      {nav && (
        <div
          ref={overlayRef}
          className="roomveil"
          aria-hidden
          style={{
            background: TEMP_SURFACE[nav.temp],
            color: TEMP_TEXT[nav.temp],
            clipPath: `circle(0px at ${nav.x}px ${nav.y}px)`,
          }}
        >
          <span className="roomveil__name">{nav.name}</span>
        </div>
      )}
    </main>
  );
}
