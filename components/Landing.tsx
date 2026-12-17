"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { startCommute } from "@/lib/commute";
import { LeadForm } from "./LeadForm";
import { site } from "@/lib/site";
import { lineBreakScene, sameMorningScene } from "@/lib/illustrations";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

const pitIcons = [
  <><path d="M8 8a4 4 0 018 0" /><path d="M6 8h12l2 12H4z" /><path d="M9.5 14h5" /></>,
  <><path d="M7 4v9h10M7 13v7M17 13v7M7 9h8" /><path d="M3 3l18 18" /></>,
  <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M6 18h12M15 18L12 5h-3" /><path d="M17 4.5a2.5 2.5 0 114 1.8c-.8.6-1.5 1-1.5 2" /><circle cx="19.5" cy="10.5" r=".4" /></>,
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
  { src: "/images/station-2.webp", w: 900, h: 1600, pos: "50% 75%" },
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

function LineBreak() {
  const { t, dir } = useLanguage();
  return (
    <section className="brk" id="pains">
      <div className="fun pad">
        <div className="wrap">
          <p className="kick">{t.brk.kicker}</p>
          <h2>{t.brk.title}</h2>
          <p className="lede">{t.brk.lede}</p>
          <p className="ask">{t.brk.ask}</p>
        </div>
      </div>
      <div className="brkart" aria-hidden="true">
        <svg className="bd" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax meet" dangerouslySetInnerHTML={{ __html: lineBreakScene(false, t.brk.drop, dir) }} />
        <svg className="bm" viewBox="0 0 400 340" preserveAspectRatio="xMidYMax meet" dangerouslySetInnerHTML={{ __html: lineBreakScene(true, t.brk.drop, dir) }} />
      </div>
      <div className="hard pad">
        <div className="wrap">
          <h2>{t.pains.title}</h2>
          <div className="pits">
            {t.pains.points.map((p, i) => (
              <article className="pit" key={p.title}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{pitIcons[i]}</svg>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SameMorning() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.35 },
    );
    list.querySelectorAll(".mo").forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);
  return (
    <section className="day sec pad" id="route">
      <div className="wrap">
        <div className="dhead">
          <h2>{t.day.title}</h2>
          <p className="lede">{t.day.lede}</p>
          <div className="keys">
            <span className="kb">{t.day.before}</span>
            <span className="ka">{t.day.after}</span>
          </div>
        </div>
        <ol className="moments" ref={listRef}>
          {t.day.moments.map((m) => (
            <li className="mo" key={m.scene}>
              <div className="tm">
                <b>{m.time}</b>
                <span>{m.place}</span>
              </div>
              <figure className="pn b">
                <svg viewBox="0 0 400 240" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sameMorningScene(m.scene, "b") }} />
                <figcaption>{m.before}</figcaption>
              </figure>
              <figure className="pn a">
                <svg viewBox="0 0 400 240" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sameMorningScene(m.scene, "a") }} />
                <figcaption>{m.after}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
        <div className="dend">
          <Image src="/images/closing.webp" alt={t.day.imageAlt} width={900} height={1125} sizes="(max-width: 820px) 100vw, 420px" />
          <div>
            <p className="big">{t.day.endTitle}</p>
            <p className="lede">{t.day.endLede}</p>
            <a className="btn" href="#join">
              {t.day.cta} <Arrow />
            </a>
          </div>
        </div>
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
      <div className="navbar pad">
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
        </div>
      </div>

      <div className="top">
        <div className="pad">
          <div className="wrap">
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

        <LineBreak />

        <SameMorning />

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

        <section className="founder sec pad" id="founder">
          <div className="wrap">
            <Image className="fimg" src="/images/founder-2.webp" alt={t.founder.imageAlt} width={800} height={1000} sizes="(max-width: 820px) 100vw, 440px" />
            <div>
              <p className="kick">{t.founder.kicker}</p>
              <h2>{t.founder.title}</h2>
              {t.founder.paras.map((p) => (
                <p className="lede" key={p}>{p}</p>
              ))}
              {(site.linkedin || site.facebook) && (
                <div className="flinks">
                  {site.linkedin && (
                    <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                      {t.founder.linkedin}
                    </a>
                  )}
                  {site.facebook && (
                    <a className="btn line" href={site.facebook} target="_blank" rel="noopener noreferrer">
                      {t.founder.facebook}
                    </a>
                  )}
                </div>
              )}
              {site.linkedin && (
                <p className="finv">
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">{t.founder.investors}</a>
                </p>
              )}
            </div>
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
          <Image src="/images/logo-color.png" alt="Rollit" width={998} height={459} sizes="200px" />
          <span>{t.footer.tagline}</span>
          {site.facebook ? (
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">{t.footer.follow}</a>
          ) : (
            <span>{t.footer.follow}</span>
          )}
          <span className="flegal">
            <a href="/privacy">{t.footer.privacy}</a>
            <a href="/accessibility">{t.footer.accessibility}</a>
          </span>
          <span>{t.footer.rights}</span>
        </div>
      </footer>
    </>
  );
}
