"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { startCommute } from "@/lib/commute";
import { LeadForm } from "./LeadForm";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

const Cross = () => (
  <svg className="mk" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
);
const Dash = () => (
  <svg className="mk" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 12h12" />
  </svg>
);
const Check = () => (
  <svg className="mk" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/* icons for the compare rows: home, ride, train, office, café */
const momentIcons = [
  <><path d="M4 11l8-7 8 7v9H4z" /><path d="M10 20v-6h4v6" /></>,
  <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M6 18h12M15 18L12 4h-3" /></>,
  <><rect x="4" y="5" width="16" height="12" rx="3" /><path d="M4 11h16M8 17l-2 3M16 17l2 3" /></>,
  <><rect x="3" y="8" width="18" height="11" rx="2" /><path d="M9 8V5h6v3M3 13h18" /></>,
  <><path d="M5 9h12v5a5 5 0 01-5 5H10a5 5 0 01-5-5z" /><path d="M17 11h1.5a2.5 2.5 0 010 5H17M8 3v3M12 3v3" /></>,
];

/* icons for the benefit cards */
const benefitIcons = [
  <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></>,
  <><circle cx="7" cy="18" r="3" /><path d="M7 15V4M7 4h6M10 18h10" /></>,
  <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 017.5-2" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  <><path d="M5 19C5 10 11 5 20 5c0 9-5 15-14 15" /><path d="M5 19l8-8" /></>,
];

const stepImages = [
  { src: "/images/mech.webp", w: 1100, h: 614, pos: undefined },
  { src: "/images/street.webp", w: 900, h: 1117, pos: "50% 85%" },
  { src: "/images/station.webp", w: 900, h: 1600, pos: "50% 100%" },
];

type Commute = { setPlaying: (v: boolean) => void; destroy: () => void };

function Hero() {
  const { t, dir } = useLanguage();
  const sceneRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const anim = useRef<Commute | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const host = sceneRef.current;
    const sv = svgRef.current;
    const list = stepsRef.current;
    if (!host || !sv || !list) return;
    anim.current = startCommute({
      host,
      sv,
      stepsEl: Array.from(list.children),
      mirror: dir === "rtl",
      onPlayingChange: setPlaying,
    });
    return () => {
      anim.current?.destroy();
      anim.current = null;
    };
  }, [dir]);

  return (
    <section className="hero2">
      <div className="hl">
        <h1>
          <span>{t.hero.title[0]}</span>
          <span>{t.hero.title[1]}</span>
        </h1>
        <div className="side">
          <p className="sub">{t.hero.subtitle}</p>
          <div className="acts">
            <a className="btn" href="#join">
              {t.hero.ctaPrimary} <Arrow />
            </a>
            <a className="btn line" href="#how">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
      <div className="scene" ref={sceneRef} role="img" aria-label={t.hero.sceneLabel}>
        <svg ref={svgRef} />
      </div>
      <div className="cap">
        <ol ref={stepsRef}>
          {t.hero.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <button
          type="button"
          className="pp"
          aria-label={playing ? t.hero.pause : t.hero.play}
          onClick={() => anim.current?.setPlaying(!playing)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? "M8 5v14M16 5v14" : "M8 5l11 7-11 7z"} />
          </svg>
        </button>
      </div>
    </section>
  );
}

function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  return (
    <button type="button" className="lang" onClick={toggleLang} lang={lang === "he" ? "en" : "he"}>
      {lang === "he" ? "EN" : "עברית"}
    </button>
  );
}

export function Landing() {
  const { t } = useLanguage();

  return (
    <>
      <div className="top">
        <div className="pad">
          <div className="wrap">
            <header className="nav">
              <Image src="/images/logo-white.png" alt="Rollit" width={400} height={192} priority />
              <nav aria-label={t.nav.label}>
                {t.nav.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="navr">
                <LanguageToggle />
                <a className="btn" href="#join">
                  {t.nav.cta}
                </a>
              </div>
            </header>
            <Hero />
          </div>
        </div>
      </div>

      <main>
        <section className="mile sec pad" id="mile">
          <div className="wrap">
            <h2>{t.mile.title}</h2>
            <figure className="milepic">
              <Image src="/images/ride.webp" alt={t.mile.imageAlt} width={1600} height={893} sizes="(max-width: 1260px) 100vw, 1200px" />
            </figure>
            <div className="nocar">
              {t.mile.points.map((p) => (
                <div key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pains sec pad" id="pains">
          <div className="wrap">
            <h2>{t.pains.title}</h2>
            <p className="lede">{t.pains.lede}</p>
            <div className="bgrid">
              {t.pains.points.map((p) => (
                <article className="bn" key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="route sec pad" id="route">
          <div className="wrap">
            <div className="head">
              <h2>{t.route.title}</h2>
              <p className="lede">{t.route.lede}</p>
            </div>
            <div className="cmp" role="table" aria-label={t.route.tableLabel}>
              <div className="cr ch" role="row">
                <div className="cm" role="columnheader" />
                <div className="cwo" role="columnheader">{t.route.without}</div>
                <div className="cw" role="columnheader">
                  <b>{t.route.with}</b>
                </div>
              </div>
              {t.route.rows.map((r, i) => (
                <div className="cr" role="row" key={r.moment}>
                  <div className="cm" role="rowheader">
                    <svg viewBox="0 0 24 24" aria-hidden="true">{momentIcons[i]}</svg>
                    <span>{r.moment}</span>
                  </div>
                  <div className={r.neutral ? "cwo ok" : "cwo"} role="cell">
                    {r.neutral ? <Dash /> : <Cross />}
                    <span>{r.without}</span>
                  </div>
                  <div className="cw" role="cell">
                    <Check />
                    <span>{r.with}</span>
                  </div>
                </div>
              ))}
              <div className="cr cf" role="row">
                <div className="cm" role="cell" />
                <div className="cwo" role="cell">
                  <b>{t.route.totalWithout.count}</b>
                  <span>{t.route.totalWithout.text}</span>
                </div>
                <div className="cw" role="cell">
                  <b>{t.route.totalWith.count}</b>
                  <span>{t.route.totalWith.text}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="how sec pad" id="how">
          <div className="wrap">
            <h2>{t.how.title}</h2>
            <div className="steps">
              {t.how.steps.map((s, i) => (
                <article className="step" key={s.title}>
                  <figure>
                    <Image
                      src={stepImages[i].src}
                      width={stepImages[i].w}
                      height={stepImages[i].h}
                      alt={s.alt}
                      sizes="(max-width: 820px) 100vw, 400px"
                      style={stepImages[i].pos ? { objectPosition: stepImages[i].pos } : undefined}
                    />
                  </figure>
                  <div>
                    <div className="n">{i + 1}</div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bens sec pad" id="why">
          <div className="wrap">
            <h2>{t.why.title}</h2>
            <div className="bgrid">
              {t.why.points.map((p, i) => (
                <article className="bn" key={p.title}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{benefitIcons[i]}</svg>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why sec pad" id="store">
          <div className="wrap grid">
            <div>
              <h2>{t.store.title}</h2>
              <p className="lede" style={{ marginTop: 20 }}>
                {t.store.lede}
              </p>
              <Image className="standimg" src="/images/stand.webp" alt={t.store.imageAlt} width={900} height={1117} sizes="(max-width: 820px) 100vw, 460px" />
            </div>
            <dl>
              {t.store.places.map((p) => (
                <div key={p.place}>
                  <dt>{p.place}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="join sec pad" id="join">
          <div className="wrap grid">
            <div>
              <Image className="joinimg" src="/images/open.webp" alt={t.join.imageAlt} width={1000} height={1000} sizes="(max-width: 820px) 100vw, 420px" />
              <h2>{t.join.title}</h2>
              <p className="lede">{t.join.lede}</p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="pad">
        <div className="wrap">
          <Image src="/images/logo-white.png" alt="Rollit" width={400} height={192} />
          <span>{t.footer.tagline}</span>
          <span>{t.footer.follow}</span>
          <span>{t.footer.rights}</span>
        </div>
      </footer>
    </>
  );
}
