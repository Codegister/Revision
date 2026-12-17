import { useEffect, useMemo, useState } from "react";
import DeckSelect from "./DeckSelect.jsx";
import { entryTopicLabels, formatCount, spanishDeck, spanishDeckMeta } from "./data.js";

const PAGE = 120;

const searchNormalise = (text) =>
  String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export default function SpanishBank({ deckId, progress }) {
  const [filter, setFilter] = useState(() => spanishDeckMeta(deckId).id);
  const [query, setQuery] = useState("");
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const meta = spanishDeckMeta(filter);
  const deck = useMemo(() => spanishDeck(filter), [filter]);
  const needle = searchNormalise(query);

  const matches = useMemo(
    () =>
      deck.filter((entry) => {
        if (onlyLearning && progress[entry.id] === "known") return false;
        if (!needle) return true;
        return entry.search.includes(needle);
      }),
    [deck, needle, onlyLearning, progress]
  );

  useEffect(() => {
    setLimit(PAGE);
  }, [filter, needle, onlyLearning]);

  const shown = matches.slice(0, limit);

  return (
    <div className="wrap page spanish-page spanish-bank">
      <a className="back" href="#/spanish">
        ← Spanish overview
      </a>
      <header className="page-head">
        <p className="eyebrow">Spanish · Higher tier · Word bank</p>
        <h1>{meta.label}</h1>
        <p className="page-lede">
          {meta.blurb} {formatCount(deck.length)} {deck.length === 1 ? "word" : "words"} in this deck.
        </p>
        <div className="hero-actions">
          <a className="btn" href={`#/spanish/drill/${meta.id}`}>
            Drill these {formatCount(deck.length)} words
          </a>
          <a className="btn outline" href={`#/spanish/recall/${meta.id}`}>
            Write from memory
          </a>
          <a className="btn outline" href={`#/spanish/choice/${meta.id}`}>
            Multiple choice
          </a>
        </div>
      </header>

      <div className="deck-controls bank-controls">
        <label>
          <span>Deck</span>
          <DeckSelect value={filter} onChange={setFilter} />
        </label>
        <label className="bank-search">
          <span>Search</span>
          <input
            type="search"
            value={query}
            placeholder="Spanish or English…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="toggles">
          <button
            type="button"
            className={`toggle ${onlyLearning ? "on" : ""}`}
            aria-pressed={onlyLearning}
            onClick={() => setOnlyLearning((value) => !value)}
          >
            Only ones I'm still learning
          </button>
        </div>
      </div>

      <div className="bank-meta">
        <span>
          {matches.length === deck.length
            ? `${formatCount(deck.length)} ${deck.length === 1 ? "word" : "words"}`
            : `${formatCount(matches.length)} of ${formatCount(deck.length)} words`}
        </span>
        <span>{shown.length < matches.length ? `Showing ${formatCount(shown.length)}` : ""}</span>
      </div>

      {shown.length === 0 ? (
        <div className="empty-deck">
          <h2>No words match</h2>
          <p>Try a different search or deck, or turn off “only ones I'm still learning”.</p>
          <button
            className="btn"
            type="button"
            onClick={() => {
              setQuery("");
              setOnlyLearning(false);
            }}
          >
            Clear the filters
          </button>
        </div>
      ) : (
        <div className="vocab-list">
          {shown.map((entry) => (
            <article key={entry.id} className="vocab-card">
              <div className="vocab-card-head">
                <h3 className="vocab-es" lang="es">
                  {entry.es}
                </h3>
                {progress[entry.id] === "known" && <span className="known-tag">known</span>}
              </div>
              <p className="vocab-en">{entry.en}</p>
              <div className="chips">
                <span className={`chip tier ${entry.higherOnly ? "hi" : ""}`}>{entry.tierLabel}</span>
                <span className="chip tech">{entry.posLabel}</span>
                {entryTopicLabels(entry).map((label) => (
                  <span className="chip" key={label}>
                    {label}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {shown.length < matches.length && (
        <div className="vocab-more">
          <button type="button" className="btn outline" onClick={() => setLimit((value) => value + PAGE)}>
            Show {formatCount(Math.min(PAGE, matches.length - shown.length))} more
          </button>
          <p>
            Showing {formatCount(shown.length)} of {formatCount(matches.length)}
          </p>
        </div>
      )}
    </div>
  );
}
