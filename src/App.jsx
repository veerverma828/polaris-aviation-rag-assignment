import { useEffect, useRef, useState } from "react";
import {
  company,
  docLabel,
  title,
  role,
  intro,
  build,
  walk,
  prompts,
  good,
  poor,
  investigate,
  investigateSteps,
  submit,
} from "./content.js";

const sections = [
  { id: "project", n: "01", label: "Your RAG project" },
  { id: "build", n: "02", label: "What did you build?" },
  { id: "good", n: "3A", label: good.label },
  { id: "poor", n: "3B", label: poor.label },
  { id: "investigate", n: "04", label: investigate.heading },
  { id: "submit", n: "05", label: submit.heading },
];
const sectionIds = sections.map((s) => s.id);

/* ---------- hooks ---------- */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current = ids[0];
      if (atBottom) {
        current = ids[ids.length - 1];
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
}

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setP(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return p;
}

/* ---------- small pieces ---------- */

function Prose({ text }) {
  return (
    <div className="prose">
      {text.split("\n\n").map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function Lines({ text }) {
  return (
    <>
      {text.split("\n").map((l, i) => (
        <p key={i}>{l || " "}</p>
      ))}
    </>
  );
}

function Highlight({ text, mark }) {
  if (!mark || !text.includes(mark)) return text;
  const [before, after] = text.split(mark);
  return (
    <>
      {before}
      <mark>{mark}</mark>
      {after}
    </>
  );
}

function Chapter({ id, n, title: heading, prompt, tone, children, hideTitle }) {
  return (
    <section id={id} className={"chapter" + (tone ? " " + tone : "")}>
      <aside className="chapter-side">
        <span className="chapter-n">{n}</span>
        <h2 className={hideTitle ? "sr-only" : undefined}>{heading}</h2>
        {prompt && <p className="prompt">{prompt}</p>}
      </aside>
      <div className="chapter-body">{children}</div>
    </section>
  );
}

function Label({ children, prompt }) {
  return (
    <div className="label">
      <h3>{children}</h3>
      <p className="prompt">{prompt}</p>
    </div>
  );
}

function Window({ shot, onOpen }) {
  return (
    <figure className="window">
      <div className="window-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>Querywise</span>
      </div>
      <button
        className="window-shot"
        aria-label={"Enlarge screenshot: " + shot.alt}
        onClick={() => onOpen(shot)}
      >
        <img src={shot.src} alt={shot.alt} loading="lazy" />
      </button>
    </figure>
  );
}

function Passages({ header, passages }) {
  return (
    <>
      <div className="chips">
        {header.map((l, i) => (
          <span key={i} className="chip">
            {l}
          </span>
        ))}
      </div>
      <div className="passages">
        {passages.map((p, i) =>
          p.used ? (
            <article key={i} className="passage used">
              <div className="passage-top">
                <span className="passage-title">{p.title}</span>
                <span className="pill pill-used">Used in answer</span>
              </div>
              <p className="passage-text">
                <Highlight text={p.text} mark={p.mark} />
              </p>
            </article>
          ) : (
            <details key={i} className="passage folded">
              <summary>
                <span className="passage-title">{p.title}</span>
                <span className="pill">Not used</span>
                <span className="fold-hint" aria-hidden="true" />
              </summary>
              <p className="passage-text">
                <Highlight text={p.text} mark={p.mark} />
              </p>
            </details>
          )
        )}
      </div>
    </>
  );
}

function QuestionChapter({ id, n, data, tone, onOpen }) {
  return (
    <Chapter id={id} n={n} title={data.label} tone={tone}>
      <ol className="steps qa">
        <li className="step">
          <span className="step-n">1</span>
          <div className="step-body">
            <Label prompt={prompts.question}>Question</Label>
            <div className="bubble-row user">
              <blockquote className="bubble user-bubble">{data.question}</blockquote>
            </div>
          </div>
        </li>

        <li className="step">
          <span className="step-n">2</span>
          <div className="step-body">
            <Label prompt={prompts.answer}>Answer</Label>
            <div className="bubble-row">
              <span className="avatar" aria-hidden="true">
                A
              </span>
              <div className="bubble bot-bubble">
                <Lines text={data.answer} />
              </div>
            </div>
            {data.shots.length > 0 && (
              <div className="shots">
                {data.shots.map((s) => (
                  <Window key={s.src} shot={s} onOpen={onOpen} />
                ))}
              </div>
            )}
          </div>
        </li>

        <li className="step">
          <span className="step-n">3</span>
          <div className="step-body">
            <Label prompt={prompts.evidence}>Retrieved evidence</Label>
            <Passages header={data.evidenceHeader} passages={data.passages} />
          </div>
        </li>

        <li className="step">
          <span className="step-n">4</span>
          <div className="step-body">
            <Label prompt={prompts.judgment}>Your judgment</Label>
            <div className="note">
              <Prose text={data.judgment} />
            </div>
          </div>
        </li>
      </ol>
    </Chapter>
  );
}

/* ---------- app ---------- */

export default function App() {
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const opener = useRef(null);
  const openShot = (shot) => {
    opener.current = document.activeElement;
    setLightbox(shot);
  };
  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    if (!lightbox && opener.current) {
      opener.current.focus?.();
      opener.current = null;
    }
  }, [lightbox]);

  useEffect(() => {
    const link = document.querySelector(".topnav a.active");
    const nav = document.querySelector(".topnav");
    if (link && nav && nav.scrollWidth > nav.clientWidth) {
      const l = link.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      // position of the active tab if the bar were scrolled fully to the start
      const startRight = l.right - n.left + nav.scrollLeft;
      let left;
      if (startRight <= nav.clientWidth - 8) {
        left = 0; // it fits with the first tab showing, so start from the first tab
      } else if (l.right > n.right - 8) {
        left = nav.scrollLeft + (l.right - n.right) + 16; // minimal nudge to show it
      } else if (l.left < n.left + 8) {
        left = nav.scrollLeft - (n.left - l.left) - 16;
      } else {
        return; // already fully visible, leave the bar where it is
      }
      nav.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  }, [active]);

  return (
    <>
      <a className="skip" href="#project">
        Skip to content
      </a>

      <header className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#top" aria-label={company}>
            <span className="wordmark">{company}</span>
          </a>
          <nav className="topnav" aria-label="Sections">
            {sections.map((s) => (
              <a
                key={s.id}
                href={"#" + s.id}
                className={active === s.id ? "active" : ""}
              >
                <span className="nav-n">{s.n}</span>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-in">
            <h1>
              {title.split("RAG").map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <em>RAG</em>}
                </span>
              ))}
            </h1>
            <p className="role">{role}</p>

            <div className="hero-cards">
              <a className="hero-card good" href="#good">
                <span className="hero-card-label">{good.label}</span>
                <span className="hero-card-q">{good.question}</span>
              </a>
              <a className="hero-card poor" href="#poor">
                <span className="hero-card-label">{poor.label}</span>
                <span className="hero-card-q">{poor.question}</span>
              </a>
            </div>
          </div>
        </section>

        <Chapter
          id="project"
          n="01"
          title="Your RAG project"
          prompt={intro.prompt}
          hideTitle
        >
          <Prose text={intro.answer} />
        </Chapter>

        <Chapter id="build" n="02" title="What did you build?" prompt={build.prompt}>
          <Prose text={build.answer} />
        </Chapter>

        <div className="divider">
          <span className="chapter-n">03</span>
          <h2>{walk.heading}</h2>
          <p className="prompt">{walk.prompt}</p>
        </div>

        <QuestionChapter id="good" n="3A" data={good} tone="good" onOpen={openShot} />
        <QuestionChapter id="poor" n="3B" data={poor} tone="poor" onOpen={openShot} />

        <Chapter
          id="investigate"
          n="04"
          title={investigate.heading}
          prompt={investigate.prompt}
        >
          <ol className="steps">
            {investigateSteps.map((q, i) => (
              <li key={i} className="step">
                <span className="step-n">{i + 1}</span>
                <div className="step-body">
                  <h3>{q}</h3>
                  <Prose text={investigate.parts[i]} />
                  {i === investigateSteps.length - 1 && (
                    <div className="shots">
                      <Window shot={investigate.shot} onOpen={openShot} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="submit" n="05" title={submit.heading} prompt={submit.prompt}>
          <div className="note">
            <Prose text={submit.answer} />
          </div>
        </Chapter>
      </main>

      <footer className="footer">
        <span className="wordmark">{company}</span>
        <span>{docLabel}</span>
      </footer>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
        >
          <button
            className="lightbox-close"
            aria-label="Close enlarged screenshot"
            autoFocus
            onClick={() => setLightbox(null)}
          >
            Close
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
