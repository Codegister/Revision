import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { papers, texts, allQuotes, textById } from "./data.js";
import Flashcards from "./Flashcards.jsx";
import Ring from "./Ring.jsx";
import { loadProgress, saveProgress } from "./progress.js";
import SpanishHome from "./spanish/SpanishHome.jsx";
import SpanishBank from "./spanish/SpanishBank.jsx";
import SpanishDrill from "./spanish/SpanishDrill.jsx";
import SpanishChoice from "./spanish/SpanishChoice.jsx";
import { vocab } from "./spanish/data.js";
import CSHome, { CSPaperPage } from "./cs/CSHome.jsx";
import CSFlashcards from "./cs/CSFlashcards.jsx";
import CSQuiz from "./cs/CSQuiz.jsx";
import { csQuestions } from "./cs/data.js";
import {
  applyAnswer,
  dayKey,
  levelInfo,
  loadGame,
  playCorrect,
  playLevelUp,
  playRoundDone,
  playToggle,
  playWrong,
  ROUND_SECONDS,
  saveGame,
  streakInfo,
} from "./game.js";
import { Confetti, GameHud, SidebarNib, TodayCard } from "./GameUI.jsx";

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

function CardsPage({ textId, initialMode, progress, mark, onAnswer, rescue }) {
  return (
    <div className="wrap page">
      <Flashcards
        key={`${textId || "all"}-${initialMode}`}
        initialText={textId || "all"}
        initialMode={initialMode}
        progress={progress}
        mark={mark}
        onAnswer={onAnswer}
        rescue={rescue}
      />
    </div>
  );
}

const GOOD_LINES = ["Lovely ink!", "That's it.", "Ink it in.", "Nice one.", "Smooth."];
const COMBO_LINES = ["Two in a row!", "You're warming up.", "Keep it flowing.", "Look at you go."];
const HOT_LINES = ["On fire!", "Unstoppable!", "Nib is bouncing!", "Big combo energy."];
const OOPS_LINES = ["Shake it off.", "Misses teach the most.", "Not yet — it'll stick next time.", "No penalty. On we go."];
const pickLine = (lines) => lines[Math.floor(Math.random() * lines.length)];

const reactionFor = (result) => {
  if (result.leveledUp) {
    if (result.stageAfter !== result.stageBefore) {
      return { mood: "levelup", line: `Level ${result.level}! Nib grew into a ${result.stageAfter}.` };
    }
    return { mood: "levelup", line: `Level ${result.level} — ${result.title}!` };
  }
  if (!result.correct) return { mood: "oops", line: pickLine(OOPS_LINES) };
  if (result.combo >= 4) return { mood: "happy", line: pickLine(HOT_LINES) };
  if (result.combo >= 2) return { mood: "happy", line: pickLine(COMBO_LINES) };
  return { mood: "happy", line: pickLine(GOOD_LINES) };
};

export default function App() {
  const fullRoute = useRoute();
  const [route, queryString = ""] = fullRoute.split("?");
  const query = useMemo(() => new URLSearchParams(queryString), [queryString]);
  const roundMode = query.has("round");
  const rescueMode = query.has("rescue");
  const [head, sub, leaf] = route.split("/");
  const isSpanish = head === "spanish";
  const isCS = head === "cs";
  const isStudy =
    head === "cards" ||
    head === "recall" ||
    (isSpanish && (sub === "drill" || sub === "recall" || sub === "choice")) ||
    (isCS && (sub === "cards" || sub === "quiz"));
  const [progress, setProgress] = useState(loadProgress);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the subjects sidebar whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [fullRoute]);

  // While the sidebar is open on a small screen: lock scrolling, close on Escape,
  // and close if the window grows to the desktop layout.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const mark = (id, value) => {
    setProgress((prev) => {
      if (!id) return prev;
      const next = { ...prev, [id]: value };
      saveProgress(next);
      return next;
    });
  };

  // Each subject resets only its own progress. Spanish ids start with "es-",
  // Computer Science ids start with "cs-"; everything else belongs to English.
  const reset = (subject) => {
    setProgress((prev) => {
      const next = {};
      Object.keys(prev).forEach((key) => {
        const owner = key.startsWith("es-") ? "spanish" : key.startsWith("cs-") ? "cs" : "english";
        if (subject !== owner) next[key] = prev[key];
      });
      saveProgress(next);
      return next;
    });
  };

  // ---------- game layer: XP, kind streak, Nib, 5-minute rounds ----------
  const [game, setGame] = useState(loadGame);
  const gameRef = useRef(game);
  gameRef.current = game;
  const [combo, setCombo] = useState(0);
  const comboRef = useRef(0);
  const [reaction, setReaction] = useState({ id: 0, mood: "idle", line: "", gained: 0, correct: null });
  const reactionTimer = useRef(null);
  const [burst, setBurst] = useState(null);
  const burstTimer = useRef(null);
  const [round, setRound] = useState(null);
  const [now, setNow] = useState(() => Date.now());

  const streak = useMemo(() => streakInfo(game.days), [game.days]);
  const level = useMemo(() => levelInfo(game.xp), [game.xp]);

  const commitGame = (next) => {
    gameRef.current = next;
    setGame(next);
    saveGame(next);
  };

  const fireConfetti = (big = false) => {
    setBurst({ id: Date.now(), big });
    if (burstTimer.current) window.clearTimeout(burstTimer.current);
    burstTimer.current = window.setTimeout(() => setBurst(null), 1200);
  };

  const handleAnswer = useCallback((correct, options = {}) => {
    const prev = gameRef.current;
    const { game: next, result } = applyAnswer(prev, {
      correct,
      wasLearning: Boolean(options.wasLearning),
      combo: comboRef.current,
    });
    comboRef.current = result.combo;
    setCombo(result.combo);
    commitGame(next);

    if (result.correct) playCorrect(result.combo, next.sound);
    else playWrong(next.sound);
    if (result.leveledUp) window.setTimeout(() => playLevelUp(next.sound), 180);

    const words = reactionFor(result);
    setReaction({
      id: Date.now(),
      mood: words.mood,
      line: words.line,
      gained: result.gained,
      correct: result.correct,
    });
    if (reactionTimer.current) window.clearTimeout(reactionTimer.current);
    reactionTimer.current = window.setTimeout(() => {
      setReaction((current) => ({ id: current.id, mood: "idle", line: "", gained: 0, correct: null }));
    }, 2600);

    if (result.leveledUp || result.combo === 5 || result.combo === 10) fireConfetti(result.leveledUp);
    return result;
  }, []);

  // A new page starts a new combo chain.
  useEffect(() => {
    comboRef.current = 0;
    setCombo(0);
  }, [route]);

  const toggleSound = () => {
    const next = !gameRef.current.sound;
    commitGame({ ...gameRef.current, sound: next });
    if (next) playToggle(true);
  };

  const changeReminderTime = (time) => {
    commitGame({ ...gameRef.current, reminderTime: time || "17:00" });
  };

  // A 5-minute round starts when the URL has ?round and the page is a study mode.
  useEffect(() => {
    if (roundMode && isStudy) {
      const entry = gameRef.current.days[dayKey()] || { xp: 0, answered: 0, correct: 0 };
      setRound({
        endsAt: Date.now() + ROUND_SECONDS * 1000,
        phase: 5,
        done: false,
        base: { xp: entry.xp, answered: entry.answered, correct: entry.correct },
      });
      setNow(Date.now());
    } else {
      setRound(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundMode, isStudy, route]);

  const roundActive = Boolean(round && !round.done);
  useEffect(() => {
    if (!roundActive) return undefined;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [roundActive]);

  useEffect(() => {
    if (!round || round.done) return;
    if (Date.now() >= round.endsAt) {
      setRound({ ...round, done: true });
      playRoundDone(gameRef.current.sound);
      fireConfetti(true);
    }
  }, [now, round]);

  const remaining = round ? Math.max(0, Math.ceil((round.endsAt - now) / 1000)) : 0;

  const extendRound = () => {
    setNow(Date.now());
    setRound((current) =>
      current
        ? { ...current, done: false, endsAt: Date.now() + ROUND_SECONDS * 1000, phase: current.phase + 5 }
        : current
    );
    playToggle(gameRef.current.sound);
  };

  const finishRound = () => {
    window.location.hash = isCS ? "#/cs" : isSpanish ? "#/spanish" : "#/";
  };

  const todayEntry = game.days[dayKey()] || { xp: 0, answered: 0, correct: 0 };
  const roundStats = round
    ? {
        xp: Math.max(0, todayEntry.xp - round.base.xp),
        answered: Math.max(0, todayEntry.answered - round.base.answered),
        correct: Math.max(0, todayEntry.correct - round.base.correct),
      }
    : null;

  const englishRescue = allQuotes.filter((q) => progress[q.id] === "learning").length;
  const spanishRescue = vocab.filter((entry) => progress[entry.id] === "learning").length;
  const csRescue = csQuestions.filter((q) => progress[q.id] === "learning").length;

  const todayCard = (subject) => (
    <div className="wrap today-wrap">
      <TodayCard
        subject={subject}
        game={game}
        level={level}
        streak={streak}
        reaction={reaction}
        rescueCount={subject === "spanish" ? spanishRescue : subject === "cs" ? csRescue : englishRescue}
        onSoundToggle={toggleSound}
        onReminderTime={changeReminderTime}
      />
    </div>
  );

  let view;

  if (!route)
    view = (
      <>
        {todayCard("english")}
        <Home progress={progress} onReset={() => reset("english")} />
      </>
    );
  else if (head === "paper1" || head === "paper2")
    view = <PaperPage paperId={head} progress={progress} />;
  else if (head === "text") view = <TextPage textId={sub} progress={progress} />;
  else if (head === "cards" || head === "recall")
    view = (
      <CardsPage
        textId={sub || ""}
        initialMode={head === "recall" ? "recall" : "cards"}
        progress={progress}
        mark={mark}
        onAnswer={handleAnswer}
        rescue={rescueMode}
      />
    );
  else if (isSpanish) {
    if (sub === "bank") {
      view = <SpanishBank key={leaf || "all"} deckId={leaf || "all"} progress={progress} />;
    } else if (sub === "drill" || sub === "recall") {
      view = (
        <SpanishDrill
          key={`${leaf || "all"}-${sub}`}
          initialDeck={leaf || "all"}
          initialMode={sub === "recall" ? "memory" : "cards"}
          progress={progress}
          mark={mark}
          onAnswer={handleAnswer}
          rescue={rescueMode}
        />
      );
    } else if (sub === "choice") {
      view = (
        <SpanishChoice
          key={leaf || "all"}
          initialDeck={leaf || "all"}
          progress={progress}
          mark={mark}
          onAnswer={handleAnswer}
          rescue={rescueMode}
        />
      );
    } else {
      view = (
        <>
          {todayCard("spanish")}
          <SpanishHome progress={progress} onReset={() => reset("spanish")} />
        </>
      );
    }
  } else if (isCS) {
    if (sub === "cards") {
      view = (
        <CSFlashcards
          key={`${leaf || "all"}-cards`}
          initialDeck={leaf || "all"}
          progress={progress}
          mark={mark}
          onAnswer={handleAnswer}
          rescue={rescueMode}
        />
      );
    } else if (sub === "quiz") {
      view = (
        <CSQuiz
          key={`${leaf || "all"}-quiz`}
          initialDeck={leaf || "all"}
          progress={progress}
          mark={mark}
          onAnswer={handleAnswer}
          rescue={rescueMode}
        />
      );
    } else if (sub === "paper1" || sub === "paper2") {
      view = <CSPaperPage paperId={sub} progress={progress} />;
    } else {
      view = (
        <>
          {todayCard("cs")}
          <CSHome progress={progress} onReset={() => reset("cs")} />
        </>
      );
    }
  } else {
    view = <Home progress={progress} onReset={() => reset("english")} />;
  }

  const enActive = (key) => {
    if (key === "paper1" || key === "paper2")
      return head === key || (head === "text" && textById(sub)?.paper === key);
    if (key === "cards") return head === "cards";
    if (key === "recall") return head === "recall";
    return false;
  };

  const esActive = (key) => {
    if (!isSpanish) return false;
    if (key === "overview") return !sub;
    return sub === key;
  };

  const csActive = (key) => {
    if (!isCS) return false;
    if (key === "overview") return !sub;
    return sub === key;
  };

  return (
    <div className="shell">
      <header className="mobile-bar">
        <a className="brand" href="#/">
          <span className="dot" />
          Inkwell
          <small>GCSE revision</small>
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="site-sidebar"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="menu-icon" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Subjects
        </button>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="sidebar-scrim"
          aria-label="Close subjects sidebar"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside id="site-sidebar" className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-inner">
          <div className="side-top">
            <a className="brand" href="#/" onClick={() => setMenuOpen(false)}>
              <span className="dot" />
              Inkwell
              <small>GCSE revision</small>
            </a>
            <button
              type="button"
              className="side-close"
              aria-label="Close subjects sidebar"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>

          <SidebarNib level={level} streak={streak} reaction={reaction} />

          <nav
            className="side-nav"
            aria-label="Subjects and sections"
            onClick={() => setMenuOpen(false)}
          >
            <p className="side-label">Subjects</p>
            <div className="side-group">
              <p className="side-title">
                <a href="#/">English Literature</a>
                <span>AQA 8702</span>
              </p>
              <a className={enActive("paper1") ? "active" : ""} href="#/paper1">
                Paper 1
              </a>
              <a className={enActive("paper2") ? "active" : ""} href="#/paper2">
                Paper 2
              </a>
              <a className={enActive("cards") ? "active" : ""} href="#/cards">
                Flashcards
              </a>
              <a className={enActive("recall") ? "active" : ""} href="#/recall">
                From memory
              </a>
            </div>

            <div className="side-group spanish">
              <p className="side-title">
                <a href="#/spanish">Spanish</a>
                <span>AQA 8692 · Higher</span>
              </p>
              <a className={esActive("overview") ? "active" : ""} href="#/spanish">
                Overview
              </a>
              <a className={esActive("bank") ? "active" : ""} href="#/spanish/bank">
                Word bank
              </a>
              <a className={esActive("drill") ? "active" : ""} href="#/spanish/drill">
                Vocab drill
              </a>
              <a className={esActive("recall") ? "active" : ""} href="#/spanish/recall">
                From memory
              </a>
              <a className={esActive("choice") ? "active" : ""} href="#/spanish/choice">
                Multiple choice
              </a>
            </div>

            <div className="side-group cs">
              <p className="side-title">
                <a href="#/cs">Computer Science</a>
                <span>OCR J277</span>
              </p>
              <a className={csActive("overview") ? "active" : ""} href="#/cs">
                Overview
              </a>
              <a className={csActive("paper1") ? "active" : ""} href="#/cs/paper1">
                Paper 1 · Computer systems
              </a>
              <a className={csActive("paper2") ? "active" : ""} href="#/cs/paper2">
                Paper 2 · Algorithms
              </a>
              <a className={csActive("cards") ? "active" : ""} href="#/cs/cards">
                Flashcards
              </a>
              <a className={csActive("quiz") ? "active" : ""} href="#/cs/quiz">
                Multiple choice
              </a>
            </div>
          </nav>

          <div className="sidebar-foot">
            <p>Progress is kept in this browser.</p>
            <p>English 8702 · Spanish 8692 · CS J277</p>
          </div>
        </div>
      </aside>

      <div className="content">
        {isStudy && (
          <GameHud
            game={game}
            level={level}
            streak={streak}
            combo={combo}
            reaction={reaction}
            round={round ? { remaining, phase: round.phase, done: round.done, stats: roundStats } : null}
            onSoundToggle={toggleSound}
            onFinishRound={finishRound}
            onExtendRound={extendRound}
          />
        )}
        <main>{view}</main>

        <footer className="site-footer">
          <div className="wrap footer-inner">
            <p>
              <strong>Inkwell</strong> · quotation bank, flashcard drill and recall practice for AQA
              GCSE English Literature (8702), vocabulary practice for AQA GCSE Spanish (8692) Higher
              tier, and flashcards and multiple-choice quizzes for OCR GCSE Computer Science (J277).
            </p>
            <p className="fine">
              Quotations are given for revision and are kept short. Check wording and line references
              against your own copy of the text or your school anthology before you use them in an
              exam, and follow the texts and cluster your school has taught you. Spanish vocabulary
              comes from AQA’s Higher tier vocabulary list for first exams in 2026; check it against
              your own materials before the exam. Computer Science content follows the OCR J277
              specification (first assessment 2022), Paper 1 sections 1.1–1.6 and Paper 2 sections
              2.1–2.5; check it against your own textbook and your teacher's guidance before the exam.
            </p>
          </div>
        </footer>
      </div>
      <Confetti burst={burst} />
    </div>
  );
}
