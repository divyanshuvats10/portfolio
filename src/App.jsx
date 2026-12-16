import { useEffect, useState } from "react";
import { profile, headlineStats, projects, earlierWork, skills, timeline } from "./data";
import portrait from "./assets/div.png";

const NAV = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return active;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            obs.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 9L9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

function SectionHead({ index, title, note }) {
  return (
    <header className="section-head reveal">
      <span className="mono label">{index}</span>
      <h2>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </header>
  );
}

function LatencyChart({ chart }) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <figure className="chart" aria-label={chart.title}>
      <figcaption className="mono label">{chart.title}</figcaption>
      {chart.rows.map((r) => (
        <div className="chart-row" key={r.label}>
          <span className="chart-label">{r.label}</span>
          <div className="chart-track">
            <div
              className={`chart-bar ${r.highlight ? "is-hi" : ""}`}
              style={{ "--w": `${Math.max((r.value / max) * 100, 2)}%` }}
            />
          </div>
          <span className="mono chart-value">
            {r.value} {chart.unit}
          </span>
        </div>
      ))}
      <p className="chart-foot mono">k6 · 1 min · after 30 s warm-up · 200-link pool</p>
    </figure>
  );
}

function Project({ p, i }) {
  return (
    <article className="project reveal" id={p.id}>
      <div className="project-meta">
        <span className="project-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
        <span className="mono label">{p.year}</span>
        <span className="mono label muted">{p.kind}</span>
      </div>
      <div className="project-body">
        <h3>{p.name}</h3>
        <p className="project-summary">{p.summary}</p>
        <dl className="metrics">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dt className="mono">{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="points">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <ul className="chips" aria-label="Tech stack">
          {p.stack.map((s) => (
            <li key={s} className="mono">{s}</li>
          ))}
        </ul>
        <div className="links">
          {p.live && (
            <a className="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">
              Live demo <Arrow />
            </a>
          )}
          <a className="btn" href={p.code} target="_blank" rel="noreferrer">
            Source <Arrow />
          </a>
          {p.extraLinks?.map((l) => (
            <a key={l.href} className="btn btn-ghost" href={l.href} target="_blank" rel="noreferrer">
              {l.label} <Arrow />
            </a>
          ))}
        </div>
      </div>
      <div className="project-visual">
        {p.image ? (
          <a href={p.live || p.code} target="_blank" rel="noreferrer" className="shot" tabIndex={-1}>
            <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" width="1440" height="900" />
          </a>
        ) : (
          p.chart && <LatencyChart chart={p.chart} />
        )}
      </div>
    </article>
  );
}

function Toolkit() {
  const [filter, setFilter] = useState("All");
  const total = skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="toolkit reveal">
      <div className="tk-filters" role="group" aria-label="Spotlight a layer of the stack">
        {["All", ...skills.map((g) => g.group)].map((f) => (
          <button
            key={f}
            type="button"
            className={`tk-pill ${filter === f ? "is-on" : ""}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
            <span className="mono">
              {f === "All" ? total : skills.find((g) => g.group === f).items.length}
            </span>
          </button>
        ))}
      </div>
      <ul className="tk-grid">
        {skills.flatMap((g) =>
          g.items.map((s) => {
            const dim = filter !== "All" && filter !== g.group;
            return (
              <li key={s.name} className={`tk-tile ${dim ? "is-dim" : ""}`}>
                <span className="tk-icon" aria-hidden="true">
                  {s.icon ? (
                    <img src={`/icons/stack/${s.icon}.svg`} alt="" width="26" height="26" loading="lazy" />
                  ) : (
                    <span className="tk-badge mono">{s.badge}</span>
                  )}
                </span>
                <span className="tk-text">
                  <span className="tk-name">{s.name}</span>
                  <span className="tk-used mono">{s.used || g.group}</span>
                </span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

export default function App() {
  const active = useActiveSection();
  useReveal();
  const year = new Date().getFullYear();

  return (
    <>
      <a href="#work" className="skip">Skip to work</a>
      <header className="topbar">
        <a href="#top" className="brand mono" aria-label="Back to top">
          <span className="brand-mark">DV</span>
          <span className="brand-text">divyanshu.vats</span>
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? "is-active" : ""}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-solid btn-sm" href={profile.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <p className="mono label reveal">
              <span className="dot" /> {profile.location} · B.Tech CSE '26
            </p>
            <h1 className="reveal">
              I build full-stack systems <em>and measure them.</em>
            </h1>
            <p className="lede reveal">
              I'm Divyanshu, a {profile.role.toLowerCase()} and 2026 CSE graduate. I work across React, Node.js,
              Java and Python, and I like projects where the numbers matter: model accuracy, p95 latency, what
              happens at 2,000 requests a second.
            </p>
            <div className="links reveal">
              <a className="btn btn-solid" href="#work">See the work</a>
              <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <dl className="stats reveal">
            {headlineStats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
                <span className="mono label muted">{s.project}</span>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="section">
          <SectionHead index="01" title="Selected work" note="Recent builds, each with a README, architecture diagram and the numbers behind it." />
          {projects.map((p, i) => (
            <Project key={p.id} p={p} i={i} />
          ))}
          <div className="earlier reveal">
            <span className="mono label">Earlier</span>
            <ul>
              {earlierWork.map((w) => (
                <li key={w.name}>
                  <a href={w.href} target="_blank" rel="noreferrer">
                    {w.name} <Arrow />
                  </a>
                  <span className="muted">{w.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHead index="02" title="Toolkit" note="Tools I've shipped with. Pick a layer to spotlight it; each tile says where I used it." />
          <Toolkit />
        </section>

        <section id="journey" className="section">
          <SectionHead index="03" title="Journey" note="Education, training, certifications and milestones." />
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title} className="reveal">
                <span className="mono label">{t.date}</span>
                <div>
                  <h3>
                    {t.href ? (
                      <a href={t.href} target="_blank" rel="noreferrer">
                        {t.title} <Arrow />
                      </a>
                    ) : (
                      t.title
                    )}
                  </h3>
                  <p>{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="section">
          <SectionHead index="04" title="About" />
          <div className="about reveal">
            <figure className="portrait">
              <img src={portrait} alt="Portrait of Divyanshu Vats" loading="lazy" />
            </figure>
            <div className="about-text">
              <p className="about-lead">
                I'm an aspiring software engineer who enjoys the backend side of things: APIs, data models, caches
                and queues, and the question of what happens when real traffic arrives.
              </p>
              <p>
                I graduated from Lovely Professional University in 2026 with a B.Tech in Computer Science (CGPA
                8.36, Dean's list top 10%). Along the way I've built across the stack: React and TypeScript on the
                front, Node.js, Spring Boot and Flask services behind it, and MongoDB, PostgreSQL, Redis and Kafka
                underneath.
              </p>
              <p>
                I care about engineering you can verify. PhishCease's classifier was chosen on a validation split
                and scored once on 41k held-out emails. The link shortener was load-tested at 2,000 requests a
                second, with and without Redis, to show exactly what the cache buys. My recent projects each ship
                with a README, an architecture diagram, seed data and the numbers behind them.
              </p>
              <dl className="about-spec">
                <div>
                  <dt className="mono label">Focus</dt>
                  <dd>Backend and full-stack engineering</dd>
                </div>
                <div>
                  <dt className="mono label">Exploring</dt>
                  <dd>System design, event streaming, ML in production</dd>
                </div>
                <div>
                  <dt className="mono label">Looking for</dt>
                  <dd>A software engineering role where I can own features end to end</dd>
                </div>
                <div>
                  <dt className="mono label">Practice</dt>
                  <dd>150+ LeetCode problems, GfG interview prep</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <SectionHead index="05" title="Let's talk" />
          <div className="contact-grid reveal">
            <a className="contact-big" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow />
            </a>
            <ul className="contact-list">
              <li>
                <span className="mono label">LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/divyanshuvats-</a>
              </li>
              <li>
                <span className="mono label">GitHub</span>
                <a href={profile.github} target="_blank" rel="noreferrer">github.com/divyanshuvats10</a>
              </li>
              <li>
                <span className="mono label">Phone</span>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              </li>
              <li>
                <span className="mono label">Résumé</span>
                <a href={profile.resume} target="_blank" rel="noreferrer">Download PDF</a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <span>© {year} Divyanshu Vats</span>
        <span>Built with React + Vite · Hosted on Vercel</span>
      </footer>
    </>
  );
}
