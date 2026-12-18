import { useCallback, useEffect, useMemo, useState } from "react";
import { allQuotes, texts, textById } from "./data.js";
import { compareRecall } from "./recall.js";
import { shuffleWith } from "./shuffle.js";

const splitQuote = (quote) => {
  const words = quote.split(/\s+/);
  if (words.length <= 3) {
    return { shown: words.slice(0, 1).join(" "), hidden: words.slice(1) };
  }
  const shownCount = Math.max(2, Math.round(words.length * 0.5));
  return { shown: words.slice(0, shownCount).join(" "), hidden: words.slice(shownCount) };
};

const firstLetters = (words) =>
  words
    .map((w) => {
      const clean = w.replace(/[^A-Za-z]/g, "");
      return clean ? clean[0].toUpperCase() : "";
    })
    .filter(Boolean)
    .join(" ");

const buildDeck = (filter, shuffleOn, learningOnly, seedValue, progressMap, rescueOnly) => {
  let pool =
    filter === "all"
      ? allQuotes
      : filter === "paper1" || filter === "paper2"
        ? allQuotes.filter((q) => q.paper === filter)
        : allQuotes.filter((q) => q.textId === filter);

  if (rescueOnly) {
    return shuffleWith(
      pool.filter((q) => progressMap[q.id] === "learning"),
      seedValue
    ).slice(0, 5);
  }
  if (learningOnly) pool = pool.filter((q) => progressMap[q.id] !== "known");

  return shuffleOn ? shuffleWith(pool, seedValue) : pool;
};

function DiffQuote({ tokens }) {
  return (
    <p className="recall-quote">
      {tokens.map((token, index) => {
        if (token.text === "/") return <br key={index} />;
        if (!token.word)
          return (
            <span key={index} className="w sep">
              {token.text}{" "}
            </span>
          );
        return (
          <span key={index} className={token.matched ? "w hit" : "w miss"}>
            {token.text}{" "}
          </span>
        );
      })}
    </p>
  );
}

function RecallCard({ card, attempt, checked, result, onAttempt, onCheck, onAdvance }) {
  const place = `${card.textTitle}${card.group ? ` · ${card.group}` : ""} · ${card.place}`;

  return (
    <section className="recall">
      <div className="recall-prompt">
        <p className="eyebrow">From memory</p>
        <p className="recall-place">{place}</p>
        <p className="recall-speaker">{card.speaker}</p>
        <p className="recall-cue">{card.why}</p>
      </div>

      {!checked ? (
        <form
          className="recall-form"
          onSubmit={(event) => {
            event.preventDefault();
            onCheck();
          }}
        >
          <label className="recall-label" htmlFor="recall-answer">
            Write the quotation that makes this point
          </label>
          <textarea
            id="recall-answer"
            className="recall-input"
            value={attempt}
            rows={3}
            spellCheck="false"
            autoComplete="off"
            placeholder="No opening words, no first letters — just what you can produce."
            onChange={(event) => onAttempt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                onCheck();
              }
            }}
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
            <p className="eyebrow">The quotation</p>
            <p
              className={`recall-score ${result.pct >= 80 ? "good" : result.pct >= 50 ? "mid" : "low"}`}
            >
              {result.pct}%
              <span>
                {result.hits} of {result.total} words in order
              </span>
            </p>
          </div>

          <DiffQuote tokens={result.tokens} />

          <p className="card-source">
            <strong>{card.speaker}</strong>
            {card.group ? ` · ${card.group}` : ""} · {card.place}
          </p>

          <p className="recall-attempt">
            <span>You wrote</span>
            {attempt.trim() ? `“${attempt.trim()}”` : "nothing"}
          </p>

          <p className="recall-legend">
            Underlined in red: the words you missed. Plain text: the words you produced in the
            right order.
          </p>

          <div className="chips">
            <span className="chip tech">{card.technique}</span>
            {card.themes.map((theme) => (
              <span className="chip" key={theme}>
                {theme}
              </span>
            ))}
          </div>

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

export default function Flashcards({ initialText, initialMode, progress, mark, onAnswer, rescue }) {
  const [mode, setMode] = useState(initialMode === "recall" ? "recall" : "cards");
  const [filter, setFilter] = useState(initialText || "all");
  const [shuffle, setShuffle] = useState(true);
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [seed, setSeed] = useState(1);
  const [deck, setDeck] = useState(() =>
    buildDeck(initialText || "all", true, false, 1, progress, Boolean(rescue))
  );
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hint, setHint] = useState(false);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState("");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setDeck(buildDeck(filter, shuffle, onlyLearning, seed, progress, Boolean(rescue)));
    setIndex(0);
    setFlipped(false);
    setHint(false);
    setResults({});
    setFinished(false);
    setAttempt("");
    setChecked(false);
    // progress is read at the moment the deck is built, not on every later change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, shuffle, onlyLearning, seed, mode]);

  const card = deck[index];
  const done = Object.keys(results).length;
  const knownCount = Object.values(results).filter((v) => v === "known").length;
  const missed = deck.filter((q) => results[q.id] === "again");
  const recallResult = checked && card ? compareRecall(attempt, card.q) : null;

  const advance = useCallback(
    (verdict) => {
      if (!card) return;
      if (onAnswer) onAnswer(verdict === "known", { wasLearning: progress[card.id] === "learning" });
      mark(card.id, verdict === "known" ? "known" : "learning");
      setResults((prev) => ({ ...prev, [card.id]: verdict }));
      setFlipped(false);
      setHint(false);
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
      if (mode === "recall") {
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
        if (card) setFlipped((f) => !f);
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

  const restart = () => setSeed((s) => s + 1);

  const retryMissed = () => {
    if (!missed.length) return;
    setDeck(missed);
    setIndex(0);
    setResults({});
    setFinished(false);
    setFlipped(false);
    setHint(false);
    setAttempt("");
    setChecked(false);
  };

  const deckLabel = useMemo(() => {
    if (rescue) return "Rescue 5";
    if (filter === "all") return "Every quotation";
    if (filter === "paper1" || filter === "paper2")
      return filter === "paper1" ? "Paper 1 — all texts" : "Paper 2 — all texts";
    return textById(filter)?.title || "Deck";
  }, [filter, rescue]);

  const masked = card ? splitQuote(card.q) : null;

  return (
    <div className="drill">
      <header className="drill-head">
        <div>
          <a className="back" href="#/">
            ← All papers
          </a>
          <h1>{mode === "cards" ? "Flashcard drill" : "Recall drill"}</h1>
          <p className="page-lede">
            {mode === "cards"
              ? "Read the opening words, say the rest from memory, then reveal. Arrow keys or the buttons mark the card."
              : "Only the point is given — never the opening words. Type the quotation from memory, then check it word by word."}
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
          <strong>Complete the line</strong>
          <span>The opening words are given</span>
        </button>
        <button
          type="button"
          aria-pressed={mode === "recall"}
          className={`drill-mode ${mode === "recall" ? "on" : ""}`}
          onClick={() => setMode("recall")}
        >
          <strong>From memory</strong>
          <span>No prompts — every word is yours</span>
        </button>
      </div>

      <div className="deck-controls">
        <label>
          <span>Deck</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Every quotation ({allQuotes.length})</option>
            <option value="paper1">Paper 1 — all texts</option>
            <option value="paper2">Paper 2 — all texts</option>
            {texts.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} ({t.quotes.length})
              </option>
            ))}
          </select>
        </label>

        <div className="toggles">
          <button
            type="button"
            className={`toggle ${shuffle ? "on" : ""}`}
            onClick={() => setShuffle((s) => !s)}
            aria-pressed={shuffle}
          >
            Shuffle {shuffle ? "on" : "off"}
          </button>
          <button
            type="button"
            className={`toggle ${onlyLearning ? "on" : ""}`}
            onClick={() => setOnlyLearning((s) => !s)}
            aria-pressed={onlyLearning}
          >
            Only ones I'm learning
          </button>
        </div>
      </div>

      <div className="deck-meta">
        <span className="deck-name">{deckLabel}</span>
        <span className="deck-count">
          {deck.length === 0 ? "no cards" : `${Math.min(done + 1, deck.length)} / ${deck.length}`}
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
                No quotations are in your learning pile yet. Mark a few as “Again” and they will
                show up here, or start a normal round.
              </p>
              <a className="btn" href="#/cards">
                Start a normal round
              </a>
            </>
          ) : (
            <>
              <h2>Nothing left in this deck</h2>
              <p>
                Every card here is already marked as known. Turn off “only ones I'm learning”, pick
                another deck, or reset your progress from the home page.
              </p>
              <button className="btn" type="button" onClick={() => setOnlyLearning(false)}>
                Show all cards again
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
                <p className="eyebrow">Complete the quotation</p>
                <p className="card-quote">
                  {masked.shown}
                  <span className="blank" aria-label="rest of the quotation">
                    {" "}
                    …
                  </span>
                </p>
                <p className="hidden-count">
                  {masked.hidden.length} word{masked.hidden.length === 1 ? "" : "s"} still to come
                </p>
              </div>

              <div className="face-bottom">
                {hint ? (
                  <div className="hint-box">
                    <p>
                      <strong>{card.speaker}</strong>
                      {card.group ? ` · ${card.group}` : ""} · {card.place}
                    </p>
                    <p className="letters">{firstLetters(masked.hidden)}</p>
                  </div>
                ) : (
                  <p className="prompt-line">{card.textTitle}{card.group ? ` · ${card.group}` : ""}</p>
                )}

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn outline small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setHint(true);
                    }}
                  >
                    Hint
                  </button>
                  <button
                    type="button"
                    className="btn small"
                    onClick={(e) => {
                      e.stopPropagation();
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
                <p className="eyebrow">The quotation</p>
                <p className="card-quote full">“{card.q}”</p>
                <p className="card-source">
                  <strong>{card.speaker}</strong>
                  {card.group ? ` · ${card.group}` : ""} · {card.place}
                </p>
                <p className="card-why">{card.why}</p>
                <div className="chips">
                  <span className="chip tech">{card.technique}</span>
                  {card.themes.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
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

      {card && !finished && mode === "recall" && (
        <RecallCard
          card={card}
          attempt={attempt}
          checked={checked}
          result={recallResult}
          onAttempt={setAttempt}
          onCheck={() => setChecked(true)}
          onAdvance={advance}
        />
      )}

      {finished && (
        <div className="deck-done">
          <p className="eyebrow">Deck complete</p>
          <h2>
            {knownCount} of {deck.length} recalled
          </h2>
          <p>
            {knownCount === deck.length
              ? "Clean sweep. Shuffle and go again tomorrow — recall a day later is what makes it stick."
              : `You marked ${missed.length} quotation${missed.length === 1 ? "" : "s"} as needing another look. Those are the ones worth a second pass now, then again tomorrow.`}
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
  );
}
