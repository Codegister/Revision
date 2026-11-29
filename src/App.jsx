import { useEffect, useState } from "react";
import { papers, texts, allQuotes, textById } from "./data.js";
import Flashcards from "./Flashcards.jsx";
import { loadProgress, saveProgress } from "./progress.js";

function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, "");
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onHash = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return route;
}

function Ring({ pct }) {
  return (
    <div className="ring" style={{ "--pct": String(pct) }} aria-hidden="true">
      <span>{pct}%</span>
    </div>
  );
}

function PaperBadge({ id }) {
  const paper = papers.find((p) => p.id === id);
  return (
    <span className={`paper-badge ${id}`}>
      <i />
      {paper ? paper.label : id}
    </span>
  );
}

function TextCard({ text, progress }) {
  const known = text.quotes.filter((q) => progress[q.id] === "known").length;
  const total = text.quotes.length;
  const pct = Math.round((known / total) * 100);

  return (
    <a className={`text-card ${text.paper}`} href={`#/text/${text.id}`}>
      <PaperBadge id={text.paper} />
      <h3>{text.title}</h3>
      <p className="author">{text.author}</p>
      <p className="section-note">{text.section} · {text.note}</p>
      <div className="card-foot">
        <div className="bar">
          <i style={{ width: `${pct}%` }} />
        </div>
        <p className="bar-label">
          {known} of {total} quotations known
          <span className="arrow">→</span>
        </p>
      </div>
    </a>
  );
}

function Home({ progress, onReset }) {
  const known = allQuotes.filter((q) => progress[q.id] === "known").length;
  const pct = Math.round((known / allQuotes.length) * 100);

  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">AQA GCSE English Literature · 8702</p>
          <h1>
            Memorise the lines.
            <br />
            <em>Own the paper.</em>
          </h1>
          <p className="lede">
            A closed-book exam is won before you enter the hall. {allQuotes.length} quotations
            across both papers, each with where it comes from and how to use it. Finish the line,
            then prove it from memory: the recall drill shows the point and nothing else.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#/cards">
              Start the flashcard drill
            </a>
            <a className="btn outline" href="#/recall">
              Recall from memory
            </a>
            <a className="btn outline" href="#/paper1">
              Browse the quote bank
            </a>
          </div>
        </div>

        <aside className="stat-panel">
          <Ring pct={pct} />
          <div>
            <p className="stat-value">
              {known} <span>/ {allQuotes.length}</span>
            </p>
            <p className="stat-label">quotations marked as known</p>
          </div>
          <button className="link-btn" onClick={onReset} type="button">
            Reset progress
          </button>
        </aside>
      </section>

      <div className="wrap">
        <div className="papers">
          {papers.map((paper) => {
            const paperTexts = texts.filter((t) => t.paper === paper.id);
            const count = paperTexts.reduce((n, t) => n + t.quotes.length, 0);
            return (
              <section key={paper.id} className={`paper-panel ${paper.id}`}>
                <p className="eyebrow">{paper.label}</p>
                <h2>{paper.title}</h2>
                <p className="paper-time">{paper.time}</p>
                <p className="paper-blurb">{paper.blurb}</p>
                <ul className="paper-list">
                  {paperTexts.map((t) => (
                    <li key={t.id}>
                      <a href={`#/text/${t.id}`}>
                        <span>{t.title}</span>
                        <span className="count">{t.quotes.length}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="paper-foot">
                  <span>{count} quotations</span>
                  <a href={`#/cards/${paper.id}`}>Drill this paper →</a>
                </div>
              </section>
            );
          })}
        </div>

        <section className="method">
          <p className="eyebrow">How to use this</p>
          <ol className="method-grid">
            <li>
              <span className="num">01</span>
              <h3>Read the bank</h3>
              <p>Each quotation comes with its speaker, act or line, technique and a sentence of analysis — enough to write a paragraph around.</p>
            </li>
            <li>
              <span className="num">02</span>
              <h3>Complete, then recall</h3>
              <p>First finish the line from its opening words. Then switch to From memory: only the point is shown, and you type every word yourself.</p>
            </li>
            <li>
              <span className="num">03</span>
              <h3>Return to the misses</h3>
              <p>Progress is saved in this browser. Come back, switch on “only ones I'm still learning” and clear the deck.</p>
            </li>
          </ol>
        </section>
      </div>
    </>
  );
}

function PaperPage({ paperId, progress }) {
  const paper = papers.find((p) => p.id === paperId);
  const paperTexts = texts.filter((t) => t.paper === paperId);
  const count = paperTexts.reduce((n, t) => n + t.quotes.length, 0);

  return (
    <div className="wrap page">
      <a className="back" href="#/">
        ← All papers
      </a>
      <header className="page-head">
        <p className="eyebrow">{paper.label}</p>
        <h1>{paper.title}</h1>
        <p className="paper-time">{paper.time}</p>
        <p className="page-lede">{paper.blurb}</p>
        <div className="hero-actions">
          <a className="btn" href={`#/cards/${paperId}`}>
            Drill all {count} quotations
          </a>
          <a className="btn outline" href={`#/recall/${paperId}`}>
            Recall from memory
          </a>
        </div>
      </header>

      <div className="text-grid">
        {paperTexts.map((text) => (
          <TextCard key={text.id} text={text} progress={progress} />
        ))}
      </div>
    </div>
  );
}

function QuoteGroup({ label, quotes, progress }) {
  return (
    <section className="quote-group">
      {label && <h2 className="group-title">{label}</h2>}
      {quotes.map((q) => (
        <article key={q.id} className="quote-card">
          <blockquote>“{q.q}”</blockquote>
          <p className="quote-meta">
            <strong>{q.speaker}</strong>
            <span aria-hidden="true">·</span>
            <span>{q.place}</span>
            {progress[q.id] === "known" && <span className="known-tag">known</span>}
          </p>
          <p className="quote-why">{q.why}</p>
          <div className="chips">
            <span className="chip tech">{q.technique}</span>
            {q.themes.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

function TextPage({ textId, progress }) {
  const text = textById(textId);

  if (!text) {
    return (
      <div className="wrap page">
        <a className="back" href="#/">
          ← All papers
        </a>
        <h1>Text not found</h1>
        <p className="page-lede">That page doesn't exist. Head back and choose a text.</p>
      </div>
    );
  }

  const known = text.quotes.filter((q) => progress[q.id] === "known").length;
  const pct = Math.round((known / text.quotes.length) * 100);
  const paper = papers.find((p) => p.id === text.paper);

  const groups = [];
  text.quotes.forEach((q) => {
    const label = q.group || "";
    const existing = groups.find((g) => g.label === label);
    if (existing) existing.quotes.push(q);
    else groups.push({ label, quotes: [q] });
  });

  return (
    <div className={`wrap page ${text.paper}`}>
      <a className="back" href={`#/${text.paper}`}>
        ← {paper.label}
      </a>
      <header className="page-head text-head">
        <PaperBadge id={text.paper} />
        <h1>{text.title}</h1>
        <p className="author big">{text.author}</p>
        <p className="paper-time">{text.note}</p>
        <p className="page-lede">{text.tagline}</p>
        <div className="hero-actions">
          <a className="btn" href={`#/cards/${text.id}`}>
            Drill these {text.quotes.length} quotations
          </a>
          <a className="btn outline" href={`#/recall/${text.id}`}>
            Recall from memory
          </a>
          <span className="inline-progress">
            <span className="bar">
              <i style={{ width: `${pct}%` }} />
            </span>
            {known} / {text.quotes.length} known
          </span>
        </div>
      </header>

      <div className="quote-list">
        {groups.map((g) => (
          <QuoteGroup key={g.label || "all"} label={g.label} quotes={g.quotes} progress={progress} />
        ))}
      </div>
    </div>
  );
}

function CardsPage({ textId, initialMode, progress, mark }) {
  return (
    <div className="wrap page">
      <Flashcards
        key={`${textId || "all"}-${initialMode}`}
        initialText={textId || "all"}
        initialMode={initialMode}
        progress={progress}
        mark={mark}
      />
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const [progress, setProgress] = useState(loadProgress);

  const mark = (id, value) => {
    setProgress((prev) => {
      if (!id) return prev;
      const next = { ...prev, [id]: value };
      saveProgress(next);
      return next;
    });
  };

  const reset = () => {
    setProgress({});
    saveProgress({});
  };

  const [head, param] = route.split("/");
  let view;
  if (!route) view = <Home progress={progress} onReset={reset} />;
  else if (head === "paper1" || head === "paper2")
    view = <PaperPage paperId={head} progress={progress} />;
  else if (head === "text") view = <TextPage textId={param} progress={progress} />;
  else if (head === "cards" || head === "recall")
    view = (
      <CardsPage
        textId={param || ""}
        initialMode={head === "recall" ? "recall" : "cards"}
        progress={progress}
        mark={mark}
      />
    );
  else view = <Home progress={progress} onReset={reset} />;

  const navActive = (key) => {
    if (key === "home") return !route;
    if (key === "cards") return head === "cards" || head === "recall";
    return head === key || (head === "text" && textById(param)?.paper === key);
  };

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#/">
            <span className="dot" />
            Inkwell
            <small>English Lit</small>
          </a>
          <nav className="nav" aria-label="Sections">
            <a className={navActive("paper1") ? "active" : ""} href="#/paper1">
              Paper 1
            </a>
            <a className={navActive("paper2") ? "active" : ""} href="#/paper2">
              Paper 2
            </a>
            <a className={navActive("cards") ? "active" : ""} href="#/cards">
              Flashcards
            </a>
          </nav>
        </div>
      </header>

      <main>{view}</main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <p>
            <strong>Inkwell</strong> · quotation bank, flashcard drill and recall practice for AQA
            GCSE English Literature (8702).
          </p>
          <p className="fine">
            Quotations are given for revision and are kept short. Check wording and line references
            against your own copy of the text or your school anthology before you use them in an
            exam, and follow the texts and cluster your school has taught you.
          </p>
        </div>
      </footer>
    </>
  );
}
