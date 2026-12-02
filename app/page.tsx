import type { CSSProperties, ReactNode } from "react";
import {
  background,
  chapters,
  contact,
  profile,
  publications,
  skills,
  timeline,
  type Project,
} from "@/content";
import Diagram from "@/components/diagrams";
import Behaviors from "@/components/Behaviors";

/** Turns "Making models *fast*" into text with the starred words in italic serif. */
function em(text: string): ReactNode {
  return text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

const pad = (n: number) => String(n).padStart(2, "0");
const rise = (i: number) => ({ "--i": i }) as CSSProperties;

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
      {up ? <path d="M5 11L11 5M6 5h5v5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  );
}

function Work({ p, tag }: { p: Project; tag: string }) {
  return (
    <article className="work" id={p.id}>
      <div className="copy">
        <p className="kicker">
          <span className="tag">{tag}</span>
          {p.kicker}
        </p>
        <h3>{p.title}</h3>
        <p className="lede">{p.lede}</p>
      </div>
      <figure className="st">
        <button className="pp" type="button" aria-label="Pause animation" aria-pressed="false" hidden>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path className="i-pause" d="M5.5 3.5v9M10.5 3.5v9" />
            <path className="i-play" d="M5 3.2l8 4.8-8 4.8z" />
          </svg>
        </button>
        <Diagram name={p.diagram} />
        <ol className="caps">
          {p.steps.map((s, i) => (
            <li key={i}>
              <i aria-hidden="true">{pad(i + 1)}</i>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div className="meta">
        <dl>
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
        <ul className="chips" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const railItems = [
    ...chapters.map((c) => ({ id: c.id, label: c.nav, ch: c.id })),
    { id: "background", label: "Path so far", ch: "" },
    { id: "contact", label: "Contact", ch: "" },
  ];

  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
            <span className="mono-mark" aria-hidden="true">FS</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <nav aria-label="Main">
            <a href={`#${chapters[0].id}`}>Work</a>
            <a className="wide" href="#background">Path</a>
            <a href="#contact">Contact</a>
            <button className="tb" type="button" aria-label="Dark theme" aria-pressed="false" hidden>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path className="moon" d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
                <g className="sun">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </g>
              </svg>
            </button>
          </nav>
        </div>
        <div className="progress" aria-hidden="true" />
      </header>

      <nav className="rail" aria-label="Sections">
        <span className="rail-line" aria-hidden="true">
          <span className="rail-fill" />
        </span>
        {railItems.map((r) => (
          <a key={r.id} href={`#${r.id}`} data-ch={r.ch || undefined}>
            <i aria-hidden="true" />
            <span>{r.label}</span>
          </a>
        ))}
      </nav>

      <main id="top">
        <section className="intro">
          <div className="wrap hero">
            <div className="hero-copy">
              <p className="eyebrow rise" style={rise(0)}>
                {profile.role} — {profile.place}
              </p>
              <h1 className="rise" style={rise(1)}>
                {profile.name}
              </h1>
              <p className="sub rise" style={rise(2)}>
                {em(profile.headline)}
              </p>
              <p className="lede rise" style={rise(3)}>
                {profile.intro}
              </p>
              <div className="cta rise" style={rise(4)}>
                <a className="btn" href={`#${chapters[0].id}`}>
                  See the work <Arrow />
                </a>
                <a className="tlink" href={`mailto:${profile.email}`}>
                  {profile.email} <Arrow up />
                </a>
              </div>
            </div>
            <aside className="status rise" style={rise(5)} aria-label="Current role">
              <p className="status-h">
                <i aria-hidden="true" /> Currently
              </p>
              <p className="status-role">{profile.now}</p>
              <p className="status-note">Video segmentation, inpainting and fast inference.</p>
            </aside>
          </div>
          <div className="wrap">
            <ul className="stats rise" style={rise(6)}>
              {profile.numbers.map((n) => (
                <li key={n.label}>
                  <b data-to={n.to} data-dec={n.dec} data-suffix={n.suffix}>
                    {n.value}
                  </b>
                  <span>{n.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {chapters.map((c, ci) => (
          <section key={c.id} className="chapter" data-ch={c.id} aria-labelledby={`${c.id}-h`}>
            <header className="chap wrap" id={c.id} data-draw>
              <span className="rule" aria-hidden="true" />
              <div>
                <p className="idx">{pad(ci + 1)} /</p>
                <h2 id={`${c.id}-h`}>{em(c.title)}</h2>
              </div>
              <p className="blurb">{c.blurb}</p>
            </header>
            <div className="wrap">
              {c.projects.map((p, pi) => (
                <Work key={p.id} p={p} tag={`${pad(ci + 1)}.${pi + 1}`} />
              ))}
            </div>
          </section>
        ))}

        <section className="chapter" aria-labelledby="background-h">
          <header className="chap wrap" id="background" data-draw>
            <span className="rule" aria-hidden="true" />
            <div>
              <p className="idx">{pad(chapters.length + 1)} /</p>
              <h2 id="background-h">{em(background.title)}</h2>
            </div>
            <p className="blurb">{background.blurb}</p>
          </header>

          <div className="wrap bg-grid">
            <div>
              <h3 className="sec">Experience</h3>
              <ol className="tl" data-draw>
                {timeline.map((t) => (
                  <li key={t.year}>
                    <span className="yr">{t.year}</span>
                    <div>
                      <strong>{t.place}</strong>
                      <p>{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="sec">Publications and contests</h3>
              <ul className="pubs">
                {publications.map((p) => (
                  <li key={p.title}>
                    <a href={p.link} target="_blank" rel="noopener noreferrer">
                      {p.title} <Arrow up />
                    </a>
                    <span>{p.text}</span>
                  </li>
                ))}
                <li>
                  <strong>Competitive programming</strong>
                  <span>ICPC Dhaka Regional participant, with placements in several inter-university contests.</span>
                </li>
              </ul>

              <h3 className="sec">What I work with</h3>
              <div className="skills">
                {skills.map((s) => (
                  <div key={s.group}>
                    <p className="skill-h">{s.group}</p>
                    <ul className="chips">
                      {s.items.split(/,\s*|\.\s+/).map((it) => (
                        <li key={it}>{it.replace(/\.$/, "")}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-h">{em(contact.title)}</h2>
            <p className="lede">{contact.text}</p>
            <a className="big-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul className="chips links">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <Arrow up />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <Arrow up />
                </a>
              </li>
              <li>
                <a href={profile.cv} download>
                  Download CV <Arrow up />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        © {year} {profile.name} — built with Next.js, deployed on Vercel
      </footer>

      <Behaviors />
    </>
  );
}
