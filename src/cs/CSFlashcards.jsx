import { useCallback, useEffect, useRef, useState } from "react";
import { shuffleWith } from "../shuffle.js";
import CSDeckSelect from "./DeckSelect.jsx";
import { CS_TOPICS, csDeck, csDeckId, csDeckMeta, formatCount } from "./data.js";

const buildDeck = (filter, shuffleOn, learningOnly, seedValue, progressMap, rescueOnly) => {
  let pool = csDeck("cards", filter);
  if (rescueOnly) {
    return shuffleWith(
      pool.filter((card) => progressMap[card.id] === "learning"),
      seedValue
    ).slice(0, 5);
  }
  if (learningOnly) pool = pool.filter((card) => progressMap[card.id] !== "known");
  return shuffleOn ? shuffleWith(pool, seedValue) : pool;
};

function CardChips({ card }) {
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

export default function CSFlashcards({ initialDeck, progress, mark, onAnswer, rescue }) {
  const startDeck = csDeckId(initialDeck || "all");
  const [filter, setFilter] = useState(startDeck);
  const [shuffle, setShuffle] = useState(true);
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [seed, setSeed] = useState(1);
  const [deck, setDeck] = useState(() => buildDeck(startDeck, true, false, 1, progress, Boolean(rescue)));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);
  const cardRef = useRef(null);

  // Once the answer is revealed, bring the whole card (including its top) under the HUD.
  const reveal = useCallback(() => {
    setFlipped(true);
    window.setTimeout(() => {
      if (cardRef.current) cardRef.current.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 80);
  }, []);

  useEffect(() => {
    setDeck(buildDeck(filter, shuffle, onlyLearning, seed, progress, Boolean(rescue)));
    setIndex(0);
    setFlipped(false);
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
  const missed = deck.filter((entry) => results[entry.id] === "again");

  const advance = useCallback(
    (verdict) => {
      if (!card) return;
      if (onAnswer) onAnswer(verdict === "known", { wasLearning: progress[card.id] === "learning" });
      mark(card.id, verdict === "known" ? "known" : "learning");
      setResults((prev) => ({ ...prev, [card.id]: verdict }));
      setFlipped(false);
      if (index + 1 >= deck.length) setFinished(true);
      else setIndex(index + 1);
    },
    [card, deck.length, index, mark, onAnswer, progress]
  );

  useEffect(() => {
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = event.target && event.target.tagName;
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (!card || finished) return;
      if (event.code === "Space") {
        event.preventDefault();
        if (flipped) setFlipped(false);
        else reveal();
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
  }, [advance, card, finished, flipped, reveal]);

  const restart = () => setSeed((value) => value + 1);

  const retryMissed = () => {
    if (!missed.length) return;
    setDeck(missed);
    setIndex(0);
    setFlipped(false);
    setResults({});
    setFinished(false);
  };

  return (
    <div className="wrap page cs-page cs-cards">
      <div className="drill cs-drill">
        <header className="drill-head">
          <div>
            <a className="back" href="#/cs">
              ← Computer Science overview
            </a>
            <h1>Flashcards</h1>
            <p className="page-lede">
              OCR GCSE Computer Science (J277). Read the question, try to answer it in your head, then
              reveal the answer and check it. Mark each card Again or Got it: the ones you miss come
              back.
            </p>
          </div>
        </header>

        <div className="deck-controls">
          <label>
            <span>Deck</span>
            <CSDeckSelect value={filter} onChange={setFilter} kind="cards" />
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
                  No Computer Science cards are in your learning pile yet. Mark a few as “Again” and
                  they will show up here, or start a normal round.
                </p>
                <a className="btn" href="#/cs/quiz?rescue=1">
                  Rescue from the quiz
                </a>
              </>
            ) : (
              <>
                <h2>Nothing left in this deck</h2>
                <p>
                  Every card here is already marked as known. Turn off “only ones I'm learning”, pick
                  another deck, or reset your Computer Science progress from the overview.
                </p>
                <button className="btn" type="button" onClick={() => setOnlyLearning(false)}>
                  Show all cards again
                </button>
              </>
            )}
          </div>
        )}

        {card && !finished && (
          <div className={`flashcard cs-flashcard ${flipped ? "is-flipped" : ""}`} ref={cardRef}>
            <div className="flashcard-inner">
              <div className="card-face card-front" onClick={reveal}>
                <div className="face-top">
                  <p className="eyebrow">
                    {paperLabel} · {card.code}
                  </p>
                  <p className="card-quote cs-card-question">{card.front}</p>
                  <p className="hidden-count">{card.topicTitle}</p>
                </div>

                <div className="face-bottom">
                  <p className="prompt-line">{deckName}</p>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn small"
                      onClick={(event) => {
                        event.stopPropagation();
                        reveal();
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
                  <p className="cs-card-answer">{card.back}</p>
                  <CardChips card={card} />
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

        {finished && (
          <div className="deck-done">
            <p className="eyebrow">Deck complete</p>
            <h2>
              {knownCount} of {formatCount(deck.length)} known
            </h2>
            <p>
              {knownCount === deck.length
                ? "Clean sweep. Shuffle and go again tomorrow — recall a day later is what makes it stick."
                : `You marked ${missed.length} card${missed.length === 1 ? "" : "s"} as needing another look. Those are the ones worth a second pass now, then again tomorrow.`}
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
              <kbd>Space</kbd> reveal · <kbd>←</kbd> again · <kbd>→</kbd> got it
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
