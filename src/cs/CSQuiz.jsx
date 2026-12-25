import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { shuffleWith } from "../shuffle.js";
import CSDeckSelect from "./DeckSelect.jsx";
import { CS_TOPICS, csDeck, csDeckId, csDeckMeta, formatCount } from "./data.js";

const buildDeck = (filter, shuffleOn, learningOnly, seedValue, progressMap, rescueOnly) => {
  let pool = csDeck("quiz", filter);
  if (rescueOnly) {
    return shuffleWith(
      pool.filter((question) => progressMap[question.id] === "learning"),
      seedValue
    ).slice(0, 5);
  }
  if (learningOnly) pool = pool.filter((question) => progressMap[question.id] !== "known");
  return shuffleOn ? shuffleWith(pool, seedValue) : pool;
};

const hashString = (text) => {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const mulberry32 = (seed) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Shuffle the four options for one question in a repeatable way for a card and round. */
const buildOptions = (question, seedValue) => {
  const rand = mulberry32(hashString(`${question.id}|${seedValue}`));
  const options = question.options.map((label, index) => ({ label, correct: index === 0 }));
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
};

function QuizChips({ card }) {
  const paperLabel = card.paper === "paper2" ? "Paper 2" : "Paper 1";
  return (
    <div className="chips cs-meta-chips">
      <span className="chip cs-chip">{paperLabel}</span>
      <span className="chip tech cs-chip-topic">
        {card.code} · {card.topicTitle}
      </span>
    </div>
  );
}

export default function CSQuiz({ initialDeck, progress, mark, onAnswer, rescue }) {
  const startDeck = csDeckId(initialDeck || "all");
  const [filter, setFilter] = useState(startDeck);
  const [shuffle, setShuffle] = useState(true);
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [seed, setSeed] = useState(1);
  const [round, setRound] = useState(0);
  const [deck, setDeck] = useState(() => buildDeck(startDeck, true, false, 1, progress, Boolean(rescue)));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);
  const cardRef = useRef(null);
  const feedbackRef = useRef(null);
  const scrollToCard = useRef(false);

  useEffect(() => {
    setDeck(buildDeck(filter, shuffle, onlyLearning, seed, progress, Boolean(rescue)));
    setIndex(0);
    setPicked(null);
    setResults({});
    setFinished(false);
    // progress is read when the deck is built, not on every later change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, shuffle, onlyLearning, seed]);

  const card = deck[index];
  const meta = csDeckMeta(filter);
  const topicMeta = card ? CS_TOPICS[card.topic] : null;
  const paperLabel = card ? (card.paper === "paper2" ? "Paper 2" : "Paper 1") : "";
  const deckName = rescue ? "Rescue 5" : meta.label;
  const done = Object.keys(results).length;
  const knownCount = Object.values(results).filter((value) => value === "known").length;
  const missed = deck.filter((question) => results[question.id] === "again");

  const options = useMemo(
    () => (card ? buildOptions(card, `${seed}-${round}`) : []),
    [card, round, seed]
  );

  const pickedOption = picked === null ? null : options[picked];
  const isRight = Boolean(pickedOption && pickedOption.correct);
  const correctOption = options.find((option) => option.correct);

  const choose = useCallback(
    (optionIndex) => {
      if (!card || picked !== null) return;
      const right = Boolean(options[optionIndex] && options[optionIndex].correct);
      if (onAnswer) onAnswer(right, { wasLearning: progress[card.id] === "learning" });
      setPicked(optionIndex);
      setResults((prev) => ({ ...prev, [card.id]: right ? "known" : "again" }));
      mark(card.id, right ? "known" : "learning");
    },
    [card, mark, onAnswer, options, picked, progress]
  );

  const next = useCallback(() => {
    if (!card || picked === null) return;
    scrollToCard.current = true;
    setPicked(null);
    if (index + 1 >= deck.length) setFinished(true);
    else setIndex(index + 1);
  }, [card, deck.length, index, picked]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = event.target && event.target.tagName;
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (!card || finished) return;
      if (picked === null) {
        let choice = -1;
        if (/^[1-4]$/.test(event.key)) choice = Number(event.key) - 1;
        else if (/^[a-dA-D]$/.test(event.key)) choice = event.key.toLowerCase().charCodeAt(0) - 97;
        if (choice >= 0 && choice < options.length) {
          event.preventDefault();
          choose(choice);
        }
        return;
      }
      if (event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, choose, finished, next, options.length, picked]);

  // Bring the verdict into view after an answer, and return to the top of the
  // question (or the completion panel) when moving on.
  useEffect(() => {
    if (picked !== null) {
      if (feedbackRef.current) {
        feedbackRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    } else if (scrollToCard.current) {
      scrollToCard.current = false;
      if (cardRef.current) {
        cardRef.current.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    }
  }, [picked, index]);

  const restart = () => setSeed((value) => value + 1);

  const retryMissed = () => {
    if (!missed.length) return;
    setDeck(missed);
    setIndex(0);
    setPicked(null);
    setResults({});
    setFinished(false);
    setRound((value) => value + 1);
  };

  return (
    <div className="wrap page cs-page cs-choice">
      <div className="drill cs-drill choice-game">
        <header className="drill-head">
          <div>
            <a className="back" href="#/cs">
              ← Computer Science overview
            </a>
            <h1>Multiple choice</h1>
            <p className="page-lede">
              OCR GCSE Computer Science (J277). Read each question, then pick the best answer from
              four options. A right pick marks it as known. A wrong pick shows the answer and the
              reason, and keeps the question in your learning pile.
            </p>
          </div>
        </header>

        <div className="deck-controls">
          <label>
            <span>Deck</span>
            <CSDeckSelect value={filter} onChange={setFilter} kind="quiz" />
          </label>

          <div className="toggles">
            <button
              type="button"
              className={`toggle ${shuffle ? "on" : ""}`}
              onClick={() => setShuffle((value) => !value)}
              aria-pressed={shuffle}
            >
              Shuffle {shuffle ? "on" : "off"}
            </button>
            <button
              type="button"
              className={`toggle ${onlyLearning ? "on" : ""}`}
              onClick={() => setOnlyLearning((value) => !value)}
              aria-pressed={onlyLearning}
            >
              Only ones I'm learning
            </button>
          </div>
        </div>

        <div className="deck-meta">
          <span className="deck-name">{deckName}</span>
          <span className="deck-count">
            {deck.length === 0
              ? "no questions"
              : `${formatCount(Math.min(done + 1, deck.length))} / ${formatCount(deck.length)}`}
          </span>
        </div>
        <div className="bar deck-bar">
          <i style={{ width: `${deck.length ? (done / deck.length) * 100 : 0}%` }} />
        </div>

        {!card && !finished && (
          <div className="empty-deck">
            {rescue ? (
              <>
                <h2>Nothing to rescue right now</h2>
                <p>
                  No Computer Science questions are in your learning pile yet. Get a few wrong and
                  they will show up here, or start a normal quiz.
                </p>
                <a className="btn" href="#/cs/quiz">
                  Start a normal quiz
                </a>
              </>
            ) : (
              <>
                <h2>Nothing left in this deck</h2>
                <p>
                  Every question here is already marked as known. Turn off “only ones I'm learning”,
                  pick another deck, or reset your Computer Science progress from the overview.
                </p>
                <button className="btn" type="button" onClick={() => setOnlyLearning(false)}>
                  Show all questions again
                </button>
              </>
            )}
          </div>
        )}

        {card && !finished && (
          <section className="recall choice-card cs-quiz-card" aria-label="Question" ref={cardRef}>
            <div className="recall-prompt">
              <p className="eyebrow">Multiple choice · {paperLabel}</p>
              <p className="recall-place">
                {topicMeta.code} · {topicMeta.title}
              </p>
              <p className="recall-cue choice-cue cs-question">{card.q}</p>
            </div>

            <div className="choice-options" role="group" aria-label="Answer options">
              {options.map((option, optionIndex) => {
                const state =
                  picked === null
                    ? ""
                    : option.correct
                      ? "correct"
                      : optionIndex === picked
                        ? "wrong"
                        : "dim";
                return (
                  <button
                    key={option.label}
                    type="button"
                    className={`choice-option ${state}`}
                    disabled={picked !== null}
                    onClick={() => choose(optionIndex)}
                  >
                    <span className="choice-key" aria-hidden="true">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="choice-label cs-option-label">{option.label}</span>
                    {picked !== null && option.correct && (
                      <span className="choice-mark" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    {optionIndex === picked && !option.correct && (
                      <span className="choice-mark" aria-hidden="true">
                        ✗
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="choice-feedback" aria-live="polite" ref={feedbackRef}>
                <div className="recall-result-top">
                  <p className="eyebrow">The answer</p>
                  <p className={`recall-verdict ${isRight ? "good" : "low"}`}>
                    {isRight ? "Correct" : "Not quite"}
                  </p>
                </div>
                <p className="vocab-answer cs-answer">{card.answer}</p>
                <p className="cs-explain">{card.why}</p>
                <p className="choice-hint">
                  {isRight
                    ? "Marked as known. Keep going."
                    : `The right option was “${
                        correctOption ? correctOption.label : card.answer
                      }”. This question stays in your learning pile.`}
                </p>
                <QuizChips card={card} />
                <div className="card-actions">
                  <button className="btn small" type="button" onClick={next}>
                    Next question →
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {finished && (
          <div className="deck-done" ref={cardRef}>
            <p className="eyebrow">Quiz complete</p>
            <h2>
              {knownCount} of {formatCount(deck.length)} right
            </h2>
            <p>
              {knownCount === deck.length
                ? "Clean sweep. Shuffle and go again tomorrow — recall a day later is what makes it stick."
                : `You missed ${missed.length} question${missed.length === 1 ? "" : "s"} this round. Those are the ones worth a second pass now, then again tomorrow.`}
            </p>
            <div className="hero-actions centered">
              {missed.length > 0 && (
                <button type="button" className="btn" onClick={retryMissed}>
                  Practise the {missed.length} I missed
                </button>
              )}
              <button type="button" className="btn outline" onClick={restart}>
                Shuffle the deck again
              </button>
            </div>
          </div>
        )}

        {card && !finished && (
          <div className="drill-foot">
            <button className="link-btn" type="button" onClick={restart}>
              Restart and reshuffle
            </button>
            <p className="keys">
              {picked === null ? (
                <>
                  <kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> to pick
                </>
              ) : (
                <>
                  <kbd>Enter</kbd> for the next question
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
