import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { shuffleWith } from "../shuffle.js";
import DeckSelect from "./DeckSelect.jsx";
import { entryTopicLabels, formatCount, shortEnglish, spanishDeck, spanishDeckMeta, vocab } from "./data.js";

const buildDeck = (filter, shuffleOn, learningOnly, seedValue, progressMap, rescueOnly) => {
  let pool = spanishDeck(filter);
  if (rescueOnly) {
    return shuffleWith(
      pool.filter((entry) => progressMap[entry.id] === "learning"),
      seedValue
    ).slice(0, 5);
  }
  if (learningOnly) pool = pool.filter((entry) => progressMap[entry.id] !== "known");
  return shuffleOn ? shuffleWith(pool, seedValue) : pool;
};

const optionLabel = (entry, direction) => (direction === "es-en" ? shortEnglish(entry.en) : entry.es);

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

/**
 * Four options for one word: the right answer plus three distractors from the
 * same deck. Closer words (same part of speech, shared topic, same tier) are
 * preferred, and a seeded random makes the quiz repeatable for a card and round.
 */
const buildOptions = (card, direction, pool, seedValue) => {
  const correctLabel = optionLabel(card, direction);
  const rand = mulberry32(hashString(`${card.id}|${seedValue}|${direction}`));
  const source = pool.length >= 8 ? pool : vocab;
  const seen = new Set([correctLabel.toLowerCase()]);
  const candidates = [];

  source.forEach((entry) => {
    if (entry.id === card.id) return;
    const label = optionLabel(entry, direction);
    const key = label.toLowerCase();
    if (!label || seen.has(key)) return;
    seen.add(key);
    let score = 0;
    if (entry.pos === card.pos) score += 5;
    if (entry.topics.some((topic) => card.topics.includes(topic))) score += 2;
    if (entry.higherOnly === card.higherOnly) score += 1;
    candidates.push({ label, score });
  });

  candidates.sort((a, b) => b.score - a.score);
  const remaining = candidates.slice(0, 40);
  const distractors = [];
  while (distractors.length < 3 && remaining.length) {
    const weights = remaining.map((_, index) => 0.94 ** index);
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    let roll = rand() * total;
    let index = 0;
    while (index < remaining.length - 1 && roll > weights[index]) {
      roll -= weights[index];
      index += 1;
    }
    distractors.push(remaining[index].label);
    remaining.splice(index, 1);
  }

  const options = [
    { label: correctLabel, correct: true },
    ...distractors.map((label) => ({ label, correct: false })),
  ];
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
};

function VocabChips({ card }) {
  return (
    <div className="chips">
      <span className={`chip tier ${card.higherOnly ? "hi" : ""}`}>{card.tierLabel}</span>
      <span className="chip tech">{card.posLabel}</span>
      {entryTopicLabels(card).map((label) => (
        <span className="chip" key={label}>
          {label}
        </span>
      ))}
    </div>
  );
}

export default function SpanishChoice({ initialDeck, progress, mark, onAnswer, rescue }) {
  const startDeck = spanishDeckMeta(initialDeck || "all").id;
  const [filter, setFilter] = useState(startDeck);
  const [direction, setDirection] = useState("es-en");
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
  }, [filter, shuffle, onlyLearning, seed, direction]);

  const card = deck[index];
  const meta = spanishDeckMeta(filter);
  const deckName = rescue ? "Rescue 5" : meta.label;
  const done = Object.keys(results).length;
  const knownCount = Object.values(results).filter((value) => value === "known").length;
  const missed = deck.filter((entry) => results[entry.id] === "again");

  const options = useMemo(
    () => (card ? buildOptions(card, direction, spanishDeck(filter), `${seed}-${round}`) : []),
    [card, direction, filter, round, seed]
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
    <div className="wrap page spanish-page spanish-choice">
      <div className="drill spanish-drill choice-game">
        <header className="drill-head">
          <div>
            <a className="back" href="#/spanish">
              ← Spanish overview
            </a>
            <h1>Multiple choice</h1>
            <p className="page-lede">
              Read the cue, then pick the right answer from four options. A right first pick marks
              the word as known. A wrong pick shows the answer and keeps the word in your learning
              pile.
            </p>
          </div>
        </header>

        <div className="deck-controls">
          <label>
            <span>Deck</span>
            <DeckSelect value={filter} onChange={setFilter} />
          </label>

          <div className="toggles">
            <button
              type="button"
              className="toggle on"
              onClick={() => setDirection((value) => (value === "es-en" ? "en-es" : "es-en"))}
              title="Swap between Spanish and English questions"
            >
              ⇄ {direction === "es-en" ? "Spanish → English" : "English → Spanish"}
            </button>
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
              ? "no cards"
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
                  No words are in your learning pile yet. Pick a few wrong answers and they will
                  show up here, or start a normal quiz.
                </p>
                <a className="btn" href="#/spanish/choice">
                  Start a normal quiz
                </a>
              </>
            ) : (
              <>
                <h2>Nothing left in this deck</h2>
                <p>
                  Every word here is already marked as known. Turn off “only ones I'm learning”, pick
                  another deck, or reset your Spanish progress from the overview.
                </p>
                <button className="btn" type="button" onClick={() => setOnlyLearning(false)}>
                  Show all words again
                </button>
              </>
            )}
          </div>
        )}

        {card && !finished && (
          <section className="recall choice-card" aria-label="Question" ref={cardRef}>
            <div className="recall-prompt">
              <p className="eyebrow">Multiple choice</p>
              <p className="recall-place">
                {direction === "es-en" ? "Pick the English meaning" : "Pick the Spanish word"} ·{" "}
                {card.tierLabel} · {card.posLabel}
              </p>
              {direction === "es-en" ? (
                <p className="recall-cue choice-cue" lang="es">
                  {card.es}
                </p>
              ) : (
                <p className="recall-cue choice-cue">{card.prompt}</p>
              )}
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
                    <span className="choice-label" lang={direction === "es-en" ? "en" : "es"}>
                      {option.label}
                    </span>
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
                <p className="vocab-answer" lang="es">
                  {card.es}
                </p>
                <p className="vocab-answer-en">{card.en}</p>
                <p className="choice-hint">
                  {isRight
                    ? "Marked as known. Keep going."
                    : `The right option was “${correctOption ? correctOption.label : card.es}”. This word stays in your learning pile.`}
                </p>
                <VocabChips card={card} />
                <div className="card-actions">
                  <button className="btn small" type="button" onClick={next}>
                    Next word →
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {finished && (
          <div className="deck-done" ref={cardRef}>
            <p className="eyebrow">Deck complete</p>
            <h2>
              {knownCount} of {formatCount(deck.length)} known
            </h2>
            <p>
              {knownCount === deck.length
                ? "Clean sweep. Shuffle and go again tomorrow — recall a day later is what makes it stick."
                : `You missed ${missed.length} word${missed.length === 1 ? "" : "s"} this round. Those are the ones worth a second pass now, then again tomorrow.`}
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
                  <kbd>Enter</kbd> for the next word
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
