import { chapters, profile, publications, skills, timeline, type Project } from "@/content";
import Diagram from "@/components/diagrams";
import Behaviors from "@/components/Behaviors";

function Work({ p }: { p: Project }) {
  return (
    <article className="work" id={p.id}>
      <div className="head">
        <p className="eyebrow">{p.kicker}</p>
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
              <i aria-hidden="true">{i + 1}</i>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div className="facts">
        <dl>
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
        <p className="tech">{p.tech.join(" · ")}</p>
      </div>
    </article>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a className="name" href="#top">
            <b>{profile.name}</b>
            <small>{profile.role}</small>
          </a>
          <nav aria-label="Main">
            <a href={`#${chapters[0].id}`}>Work</a>
            <a className="wide" href="#earlier">Background</a>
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
      </header>

      <main id="top">
        <section className="intro wrap">
          <p className="eyebrow">
            {profile.role} · {profile.place}
          </p>
          <h1>{profile.name}</h1>
          <p className="sub">{profile.headline}</p>
          <p className="lede">{profile.intro}</p>
          <div className="cta">
            <a className="btn" href={`#${chapters[0].id}`}>
              See the work
            </a>
            <a className="btn alt" href="#contact">
              Get in touch
            </a>
          </div>
          <p className="pill">
            <i aria-hidden="true" />
            {profile.now}
          </p>
          <ul className="nums">
            {profile.numbers.map((n) => (
              <li key={n.label}>
                <b>{n.value}</b>
                <span>{n.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {chapters.map((c) => (
          <section key={c.id} aria-labelledby={`${c.id}-h`}>
            <div className="chap wrap" id={c.id} data-ch={c.id}>
              <h2 id={`${c.id}-h`}>{c.title}</h2>
              <p>{c.blurb}</p>
            </div>
            <div className="wrap">
              {c.projects.map((p) => (
                <Work key={p.id} p={p} />
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="earlier-h">
          <div className="chap wrap" id="earlier" data-ch="earlier">
            <h2 id="earlier-h">Background</h2>
            <p>How I got here, what I have published, and what I work with.</p>
          </div>
          <div className="wrap plain">
            <h3 className="sec">How I got here</h3>
            <ol className="tl">
              {timeline.map((t) => (
                <li key={t.year}>
                  <b>{t.year}</b>
                  <div>
                    <strong>{t.place}.</strong> {t.text}
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="sec">Publications and contests</h3>
            <ul className="pubs">
              {publications.map((p) => (
                <li key={p.title}>
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    {p.title}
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
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap contact" id="contact" data-ch="contact" aria-labelledby="contact-h">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-h">Get in touch.</h2>
          <p className="lede">Email is the fastest way to reach me. I am based in Dhaka, Bangladesh.</p>
          <div className="cta">
            <a className="btn" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn alt" href={profile.cv} download>
              Download CV
            </a>
          </div>
          <p className="links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </section>
      </main>

      <footer className="wrap foot">
        © {year} {profile.name}. No cookies, no tracking.
      </footer>

      <nav className="chapnav" aria-label="Chapters">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`}>
            {c.nav}
          </a>
        ))}
        <a href="#earlier">Background</a>
        <a href="#contact">Contact</a>
      </nav>

      <Behaviors />
    </>
  );
}
