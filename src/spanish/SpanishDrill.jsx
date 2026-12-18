import { useCallback, useEffect, useState } from "react";
import { shuffleWith } from "../shuffle.js";
import { checkSpanish } from "./check.js";
import DeckSelect from "./DeckSelect.jsx";
import { entryTopicLabels, formatCount, spanishDeck, spanishDeckMeta } from "./data.js";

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

const VERDICTS = {
  exact: { label: "Correct", tone: "good" },
  accent: { label: "Right word — mind the accents", tone: "mid" },
  close: { label: "Nearly — check the spelling", tone: "mid" },
  wrong: { label: "Not quite", tone: "low" },
  empty: { label: "Answer shown", tone: "" },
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

function MemoryCard({ card, attempt, checked, result, onAttempt, onCheck, onAdvance }) {
  const verdict = result ? VERDICTS[result.verdict] || VERDICTS.wrong : null;

  return (
    <section className="recall">
      <div className="recall-prompt">
        <p className="eyebrow">From memory</p>
        <p className="recall-place">
          {card.tierLabel} · {card.posLabel}
        </p>
        <p className="recall-cue">{card.prompt}</p>
      </div>

      {!checked ? (
        <form
          className="recall-form"
          onSubmit={(event) => {
            event.preventDefault();
            onCheck();
          }}
        >
          <label className="recall-label" htmlFor="vocab-answer">
            Write the Spanish
          </label>
          <input
            id="vocab-answer"
            className="recall-input vocab-answer-input"
            type="text"
            value={attempt}
            lang="es"
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            placeholder="Type the Spanish — accents count."
            onChange={(event) => onAttempt(event.target.value)}
            autoFocus
          />
          <div className="recall-actions">
            <button className="btn" type="submit">
              Check it
            </button>
            <button className="btn outline small" type="button" onClick={onCheck}>
              Show the answer
            </button>
            <span className="keys">
              <kbd>Enter</kbd> to check
            </span>
          </div>
        </form>
      ) : (
        <div className="recall-result">
          <div className="recall-result-top">
            <p className="eyebrow">The Spanish</p>
            <p className={`recall-verdict ${verdict.tone}`}>{verdict.label}</p>
          </div>

          <p className="vocab-answer" lang="es">
            {card.es}
          </p>
          <p className="vocab-answer-en">{card.en}</p>

          <p className="recall-attempt">
            <span>You wrote</span>
            {attempt.trim() ? `“${attempt.trim()}”` : "nothing"}
          </p>

          <p className="recall-legend">
            The exam marks spelling, accents included. Count it only if your Spanish was right, then
            mark it honestly below.
          </p>

          <VocabChips card={card} />

          <div className="card-actions wide">
            <button className="btn outline small" type="button" onClick={() => onAdvance("again")}>
              Not yet ↩
            </button>
            <button className="btn small" type="button" onClick={() => onAdvance("known")}>
              Got it →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default function SpanishDrill({ initialDeck, initialMode, progress, mark, onAnswer, rescue }) {
  const startDeck = spanishDeckMeta(initialDeck || "all").id;
  const [mode, setMode] = useState(initialMode === "memory" ? "memory" : "cards");
  const [filter, setFilter] = useState(startDeck);
  const [direction, setDirection] = useState("es-en");
  const [shuffle, setShuffle] = useState(true);
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [seed, setSeed] = useState(1);
  const [deck, setDeck] = useState(() => buildDeck(startDeck, true, false, 1, progress, Boolean(rescue)));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState("");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setDeck(buildDeck(filter, shuffle, onlyLearning, seed, progress, Boolean(rescue)));
    setIndex(0);
    setFlipped(false);
    setResults({});
    setFinished(false);
    setAttempt("");
    setChecked(false);
    // progress is read when the deck is built, not on every later change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, shuffle, onlyLearning, seed, mode]);

  const card = deck[index];
  const meta = spanishDeckMeta(filter);
  const deckName = rescue ? "Rescue 5" : meta.label;
  const done = Object.keys(results).length;
  const knownCount = Object.values(results).filter((value) => value === "known").length;
  const missed = deck.filter((entry) => results[entry.id] === "again");
  const result = checked && card ? checkSpanish(attempt, card.es) : null;

  const advance = useCallback(
    (verdict) => {
      if (!card) return;
      if (onAnswer) onAnswer(verdict === "known", { wasLearning: progress[card.id] === "learning" });
      mark(card.id, verdict === "known" ? "known" : "learning");
      setResults((prev) => ({ ...prev, [card.id]: verdict }));
      setFlipped(false);
      setAttempt("");
      setChecked(false);
      if (index + 1 >= deck.length) setFinished(true);
      else setIndex(index + 1);
    },
    [card, deck.length, index, mark, onAnswer, progress]
  );

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target && event.target.tagName;
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (mode === "memory") {
        if (!checked) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          advance("known");
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          advance("again");
        }
        return;
      }
      if (event.code === "Space") {
        event.preventDefault();
        if (card) setFlipped((value) => !value);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        advance("known");
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        advance("again");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, card, mode, checked]);

  const restart = () => setSeed((value) => value + 1);

  const retryMissed = () => {
    if (!missed.length) return;
    setDeck(missed);
    setIndex(0);
    setResults({});
    setFinished(false);
    setFlipped(false);
    setAttempt("");
    setChecked(false);
  };

  const swapDirection = () => {
    setDirection((value) => (value === "es-en" ? "en-es" : "es-en"));
    setFlipped(false);
  };

  return (
    <div className="wrap page spanish-page">
      <div className="drill spanish-drill">
        <header className="drill-head">
          <div>
            <a className="back" href="#/spanish">
              ← Spanish overview
            </a>
            <h1>{mode === "cards" ? "Vocab drill" : "Write from memory"}</h1>
            <p className="page-lede">
              {mode === "cards"
                ? "See one side, say the other, then reveal. Swap which language comes first whenever you like; the arrow keys or the buttons mark each card."
                : "Only the English meaning is shown — never the Spanish. Type the Spanish from memory, accents included, then check it."}
            </p>
          </div>
        </header>

        <div className="drill-modes" role="group" aria-label="How to practise">
          <button
            type="button"
            aria-pressed={mode === "cards"}
            className={`drill-mode ${mode === "cards" ? "on" : ""}`}
            onClick={() => setMode("cards")}
          >
            <strong>Flashcards</strong>
            <span>See one side, reveal the other</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === "memory"}
            className={`drill-mode ${mode === "memory" ? "on" : ""}`}
            onClick={() => setMode("memory")}
          >
            <strong>From memory</strong>
            <span>English prompt — type the Spanish</span>
          </button>
        </div>

        <div className="deck-controls">
          <label>
            <span>Deck</span>
            <DeckSelect value={filter} onChange={setFilter} />
          </label>

          <div className="toggles">
            {mode === "cards" && (
              <button
                type="button"
                className="toggle on"
                onClick={swapDirection}
                title="Swap the language shown on the front of each card"
              >
                ⇄ {direction === "es-en" ? "Spanish first" : "English first"}
              </button>
            )}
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
                  No words are in your learning pile yet. Mark a few as “Not yet” and they will
                  show up here, or start a normal round.
                </p>
                <a className="btn" href="#/spanish/drill">
                  Start a normal round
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

        {card && !finished && mode === "cards" && (
          <div className={`flashcard ${flipped ? "is-flipped" : ""}`}>
            <div className="flashcard-inner">
              <div className="card-face card-front" onClick={() => setFlipped(true)}>
                <div className="face-top">
                  <p className="eyebrow">{direction === "es-en" ? "Spanish → English" : "English → Spanish"}</p>
                  {direction === "es-en" ? (
                    <p className="card-quote vocab-front" lang="es">
                      {card.es}
                    </p>
                  ) : (
                    <p className="card-quote vocab-front">{card.prompt}</p>
                  )}
                  <p className="hidden-count">
                    {card.posLabel} · {card.tierLabel}
                  </p>
                </div>

                <div className="face-bottom">
                  <p className="prompt-line">{deckName}</p>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn small"
                      onClick={(event) => {
                        event.stopPropagation();
                        setFlipped(true);
                      }}
                    >
                      Reveal
                    </button>
                  </div>
                </div>
              </div>

              <div className="card-face card-back">
                <div className="face-top">
                  <p className="eyebrow">The answer</p>
                  <p className="card-quote full" lang="es">
                    {card.es}
                  </p>
                  <p className="vocab-back-en">{card.en}</p>
                  <VocabChips card={card} />
                </div>

                <div className="face-bottom">
                  <div className="card-actions wide">
                    <button type="button" className="btn outline small" onClick={() => advance("again")}>
                      ↩ Again
                    </button>
                    <button type="button" className="btn small" onClick={() => advance("known")}>
                      Got it →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {card && !finished && mode === "memory" && (
          <MemoryCard
            card={card}
            attempt={attempt}
            checked={checked}
            result={result}
            onAttempt={setAttempt}
            onCheck={() => setChecked(true)}
            onAdvance={advance}
          />
        )}

        {finished && (
          <div className="deck-done">
            <p className="eyebrow">Deck complete</p>
            <h2>
              {knownCount} of {formatCount(deck.length)} known
            </h2>
            <p>
              {knownCount === deck.length
                ? "Clean sweep. Shuffle and go again tomorrow — recall a day later is what makes it stick."
                : `You marked ${missed.length} word${missed.length === 1 ? "" : "s"} as needing another look. Those are the ones worth a second pass now, then again tomorrow.`}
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
              {mode === "cards" ? (
                <>
                  <kbd>Space</kbd> reveal · <kbd>←</kbd> again · <kbd>→</kbd> got it
                </>
              ) : checked ? (
                <>
                  <kbd>←</kbd> not yet · <kbd>→</kbd> got it
                </>
              ) : (
                <>
                  <kbd>Enter</kbd> check your answer
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
