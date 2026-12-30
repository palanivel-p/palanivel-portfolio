import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  PROFILE, NAV, STATS, MARQUEE, PROJECTS, MORE_WORK, EXPERIENCE,
  SKILLS, INDUSTRIES, FOCUS, EDUCATION, LOG_LINES,
} from "./data";
import * as I from "./icons";
import Flow from "./Flow";

const SECTION_IDS = [...NAV.map((n) => n.id), "contact"];
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#09080c" : "#f6f5f9");
  }, [theme]);

  // Circular reveal from the toggle button where the View Transitions API exists.
  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    try { localStorage.setItem("theme", next); } catch { /* private mode */ }

    if (!document.startViewTransition || reducedMotion()) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => flushSync(apply));
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return [theme, toggle];
}

function useClock(timeZone, withSeconds = false) {
  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone, hour: "2-digit", minute: "2-digit",
        ...(withSeconds && { second: "2-digit" }), hourCycle: "h23",
      }),
    [timeZone, withSeconds]
  );
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return fmt.format(now).split(":");
}

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [ids]);
  return active;
}

// Cursor-following glow on any `.spot` card.
function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

// ─── Primitives ───────────────────────────────────────────────────────────────

// Fades and rises into place once it scrolls into view. `instant` plays it on arrival instead: the hero is on
// screen from the start, and waiting for the observer left its buttons hidden on short laptop screens.
function Reveal({ as: Tag = "div", delay = 0, instant = false, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (instant) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [instant]);
  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? " in" : ""}${className ? ` ${className}` : ""}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SectionHead({ index, label, title, sub }) {
  return (
    <Reveal className="sec-head">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-num">{index}</span>
          {label}
        </p>
        <h2 className="sec-title">{title}</h2>
      </div>
      {sub && <p className="sec-sub">{sub}</p>}
    </Reveal>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}

function LocalTime() {
  const [h, m] = useClock(PROFILE.timezone);
  return (
    <span className="mono">
      {h}<span className="blink">:</span>{m} IST
    </span>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav({ theme, onToggleTheme }) {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="progress" aria-hidden="true" />
      <nav className="nav-pill" aria-label="Primary">
        <a href="#top" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">P</span>
          <span className="brand-name">{PROFILE.firstName}</span>
        </a>
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={active === n.id ? "active" : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <I.Sun /> : <I.Moon />}
          </button>
          <a href="#contact" className={`btn btn-primary btn-sm nav-cta${active === "contact" ? " active" : ""}`}>
            Let’s talk
          </a>
          <button
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <I.Close /> : <I.Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="mobile-menu">
          {[...NAV, { id: "contact", label: "Contact" }].map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={close} style={{ "--i": i }}>
              <span className="mono">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

const LOG_VISIBLE = 11;
const HEADLINE = ["I", "build", "SaaS", "backends", "that", "keep", { em: "businesses" }, "running."];

function LiveLog() {
  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: PROFILE.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
      }),
    []
  );
  const [lines, setLines] = useState(() => {
    const now = Date.now();
    return Array.from({ length: LOG_VISIBLE }, (_, i) => ({
      id: i,
      ...LOG_LINES[i % LOG_LINES.length],
      t: fmt.format(now - (LOG_VISIBLE - i) * 1800),
    }));
  });

  useEffect(() => {
    if (reducedMotion()) return;
    let n = LOG_VISIBLE;
    const id = setInterval(() => {
      if (document.hidden) return;
      const line = { id: n, ...LOG_LINES[n % LOG_LINES.length], t: fmt.format(Date.now()) };
      n += 1;
      setLines((prev) => [...prev.slice(-(LOG_VISIBLE - 1)), line]);
    }, 1800);
    return () => clearInterval(id);
  }, [fmt]);

  return (
    <div className="term surface-dark" aria-hidden="true">
      <div className="term-bar">
        <i /><i /><i />
        <span className="term-title">~/pos-saas — app.log</span>
        <span className="term-live"><span className="dot" />live</span>
      </div>
      <div className="term-body">
        {lines.map((l) => (
          <div key={l.id} className="log">
            <span className="log-time">{l.t}</span>
            <span className={`log-kind tone-${l.tone}`}>{l.kind}</span>
            <span className="log-msg">{l.msg}</span>
            <span className="log-status">
              {l.status}
              {l.ms && <span className="log-ms"> {l.ms}</span>}
            </span>
          </div>
        ))}
      </div>
      <div className="term-foot">
        <span className="prompt">$</span> php artisan queue:work redis --tries=3
        <span className="caret" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal instant className="hero-meta">
              <span className="chip">
                <span className="dot" />
                {PROFILE.openToWork ? "Open to opportunities" : PROFILE.role}
              </span>
              <span className="chip">
                <LocalTime /> · Chennai, IN
              </span>
            </Reveal>

            <h1 className="hero-title">
              <span className="sr-only">I build SaaS backends that keep businesses running.</span>
              {HEADLINE.map((w, i) => (
                <span key={i}>
                  <span className="w" aria-hidden="true">
                    <span style={{ "--i": i }}>{typeof w === "string" ? w : <em>{w.em}</em>}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>

            <Reveal instant as="p" className="hero-lede" delay={450}>
              I’m <strong>{PROFILE.name}</strong>, a software developer with 3.5+ years of shipping
              multi-tenant POS platforms, REST APIs and payment integrations in{" "}
              <strong>PHP, Laravel and React</strong>, for restaurants, kiosks, retail, gyms, salons
              and laundries.
            </Reveal>

            <Reveal instant className="hero-ctas" delay={550}>
              <a href="#work" className="btn btn-primary">
                View selected work <I.ArrowDown />
              </a>
              {PROFILE.resume && (
                <a href={PROFILE.resume} download className="btn btn-ghost">
                  <I.Download /> Download CV
                </a>
              )}
            </Reveal>
          </div>

          <Reveal instant className="hero-visual" delay={300}>
            <LiveLog />
            <div className="float-badge" aria-hidden="true">
              <span className="float-icon"><I.Check size={14} /></span>
              <span>
                <strong>Payment verified</strong>
                <small>M-Pesa · webhook → queue</small>
              </span>
            </div>
          </Reveal>
        </div>

        <dl className="stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 80}>
              <dt className="stat-label">{s.label}</dt>
              <dd className="stat-num">
                {s.value}
                <span>{s.suffix}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Marquee() {
  const group = (hidden) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {MARQUEE.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

// ─── Work ─────────────────────────────────────────────────────────────────────

const MINI_ICONS = { code: I.Code, wallet: I.Wallet, layers: I.Layers };

function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead
          index="01"
          label="Selected work"
          title={<>Systems I’ve <em>shipped</em></>}
          sub="Most of my work lives behind logins and APIs, so here’s how each system moves data instead of screenshots."
        />

        <div className="work-list">
          {PROJECTS.map((p, i) => (
            <Reveal as="article" key={p.title} className="card spot project">
              <div className="project-body">
                <div className="project-top">
                  <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="project-meta">{p.meta}</span>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-summary">{p.summary}</p>
                <ul className="ticks">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Tags items={p.tags} />
                {p.links && (
                  <div className="project-links">
                    {p.links.map((l, j) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn btn-sm ${j === 0 ? "btn-primary" : "btn-ghost"}`}
                      >
                        {l.label} <I.ArrowUpRight size={15} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <div className="diagram">
                <div className="diagram-top">
                  <span>architecture</span>
                  <span>fig. {String(i + 1).padStart(2, "0")}</span>
                </div>
                <Flow flow={p.flow} captions={p.captions} core={p.core} title={p.title} />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="minis">
          {MORE_WORK.map((m, i) => {
            const Icon = MINI_ICONS[m.icon];
            return (
              <Reveal as="article" key={m.title} className="card spot mini" delay={i * 90}>
                <span className="mini-icon"><Icon size={20} /></span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <Tags items={m.tags} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          index="02"
          label="Experience"
          title={<>Where I’ve <em>worked</em></>}
          sub="Two companies, one through-line: production software that businesses depend on every day."
        />
        <div className="xp-list">
          {EXPERIENCE.map((x) => (
            <Reveal as="article" key={x.company} className="xp">
              <div className="xp-when">
                <span>{x.period}</span>
                <span className="xp-loc">{x.location}</span>
                {x.current && (
                  <span className="xp-now"><span className="dot" />Current role</span>
                )}
              </div>
              <div className="xp-main">
                <h3 className="xp-role">{x.role}</h3>
                <p className="xp-company">at <em>{x.company}</em></p>
                <ul className="xp-points">
                  {x.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Tags items={x.stack} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stack ────────────────────────────────────────────────────────────────────

function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHead
          index="03"
          label="Stack"
          title={<>The <em>toolkit</em></>}
          sub="Backend-first, comfortable across the stack, and very at home wiring third-party APIs together."
        />
        <div className="stack-grid">
          {SKILLS.map((s, i) => (
            <Reveal key={s.group} className="card spot stack-card" delay={(i % 3) * 80}>
              <div className="stack-head">
                <h3>{s.group}</h3>
                <span className="mono">{String(s.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="skills">
                {s.items.map((it) => (
                  <li key={it} className="skill">{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function ClockTile() {
  const [h, m, s] = useClock(PROFILE.timezone, true);
  return (
    <Reveal className="card spot tile b-time" delay={80}>
      <p className="tile-label">Local time</p>
      <p className="clock">
        {h}<span className="blink">:</span>{m}
        <span className="clock-s">{s}</span>
      </p>
      <p className="tile-foot">
        Chennai, India
        <span className="mono">{PROFILE.tzLabel}</span>
      </p>
    </Reveal>
  );
}

function About() {
  const current = EXPERIENCE.find((x) => x.current);
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead index="04" label="About" title={<>A bit <em>about</em> me</>} />
        <div className="bento">
          <Reveal className="card spot tile b-about">
            <p className="tile-label">Hello</p>
            <p className="about-big">
              I’m a backend-leaning developer who likes the parts of software most people never see:
              the <em>queues</em>, the <em>webhooks</em>, the payment callbacks that have to work every
              single time.
            </p>
            <p className="about-small">
              I design backend architecture, build REST APIs, and integrate the services businesses
              run on: payment gateways, WhatsApp Cloud API, Apple and Google Wallet, delivery
              aggregators. I care about performance, clean architecture, and production-ready code
              the next developer can maintain.
            </p>
          </Reveal>

          <ClockTile />

          {current && (
            <Reveal className="card spot tile b-now" delay={160}>
              <p className="tile-label">Currently</p>
              <p className="tile-strong">{current.role}</p>
              <p className="tile-muted">@ {current.company}</p>
              <p className="tile-foot"><span className="mono">Since {current.period.split(" — ")[0]}</span></p>
            </Reveal>
          )}

          <Reveal className="card spot tile b-edu" delay={80}>
            <p className="tile-label">Education</p>
            <div className="edu">
              <div>
                <p className="tile-strong">{EDUCATION.degree}</p>
                <p className="tile-muted">{EDUCATION.school}</p>
              </div>
              <span className="mono edu-years">{EDUCATION.years}</span>
            </div>
          </Reveal>

          <Reveal className="card spot tile b-ind">
            <p className="tile-label">Products I’ve built for</p>
            <ul className="skills">
              {INDUSTRIES.map((x) => (
                <li key={x} className="skill">{x}</li>
              ))}
            </ul>
            <span className="ghost-num" aria-hidden="true">
              {String(INDUSTRIES.length).padStart(2, "0")}
            </span>
          </Reveal>

          <Reveal className="card spot tile b-focus" delay={80}>
            <p className="tile-label">What I care about</p>
            <ul className="focus">
              {FOCUS.map((f, i) => (
                <li key={f.title}>
                  <span className="mono">0{i + 1}</span>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── Contact & footer ─────────────────────────────────────────────────────────

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-card surface-dark">
          <div className="contact-glow" aria-hidden="true" />
          <p className="eyebrow">
            <span className="eyebrow-num">05</span>Contact
          </p>
          <h2 className="contact-title">
            Let’s build something
            <br />
            that <em>scales.</em>
          </h2>
          <p className="contact-sub">
            Open to new opportunities and collaborations. Email is the fastest way to reach me.
          </p>

          <div className="email-row">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button
              className="btn btn-primary btn-sm copy-btn"
              onClick={copy}
              aria-label={copied ? "Email copied" : "Copy email address"}
            >
              {copied ? <I.Check size={16} /> : <I.Copy size={16} />}
              <span className="copy-label" aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <div className="contact-links">
            <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <I.LinkedIn size={16} /> LinkedIn <I.ArrowUpRight size={14} className="arrow" />
            </a>
            <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <I.GitHub size={16} /> GitHub <I.ArrowUpRight size={14} className="arrow" />
            </a>
            <a className="btn btn-ghost" href={PROFILE.phoneHref}>
              <I.Phone size={16} /> {PROFILE.phone}
            </a>
            {PROFILE.resume && (
              <a className="btn btn-ghost" href={PROFILE.resume} download>
                <I.Download size={16} /> CV
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>
            <LocalTime /> · Chennai
          </span>
          <span className="footer-links">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><I.LinkedIn size={16} /></a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><I.GitHub size={16} /></a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email"><I.Mail size={16} /></a>
            <a href="#top" className="to-top">Back to top <I.ArrowUp size={14} /></a>
          </span>
        </div>
        <p className="wordmark" aria-hidden="true">{PROFILE.firstName}</p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [theme, toggleTheme] = useTheme();
  useSpotlight();

  return (
    <>
      <a href="#work" className="skip">Skip to content</a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
