import Ring from "../Ring.jsx";
import { SPANISH_THEMES, SPANISH_TOPICS, formatCount, spanishDeckCount, spanishDeckMeta, vocab } from "./data.js";

const TOTAL = vocab.length;
const BOTH = vocab.filter((entry) => !entry.higherOnly).length;
const HIGHER_ONLY = TOTAL - BOTH;

export default function SpanishHome({ progress, onReset }) {
  const known = vocab.filter((entry) => progress[entry.id] === "known").length;
  const pct = TOTAL ? Math.round((known / TOTAL) * 100) : 0;

  return (
    <div className="spanish-home">
      <section className="hero wrap">
        <div>
          <p className="eyebrow">AQA GCSE Spanish · 8692 · Higher tier</p>
          <h1>
            Learn the words.
            <br />
            <em>Own the paper.</em>
          </h1>
          <p className="lede">
            The full Higher tier vocabulary list from the AQA specification: {formatCount(TOTAL)} words
            and phrases across three themes and nine topics, plus General vocabulary and Cultural
            items. Each one is marked as appearing on both tiers or as Higher-only. Flip a card
            either way, write the Spanish from memory, or pick the right answer in the multiple
            choice quiz.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#/spanish/drill">
              Start the vocab drill
            </a>
            <a className="btn outline" href="#/spanish/recall">
              Write from memory
            </a>
            <a className="btn outline" href="#/spanish/choice">
              Try multiple choice
            </a>
            <a className="btn outline" href="#/spanish/bank">
              Browse the word bank
            </a>
          </div>
        </div>

        <aside className="stat-panel">
          <Ring pct={pct} />
          <div>
            <p className="stat-value">
              {formatCount(known)} <span>/ {formatCount(TOTAL)}</span>
            </p>
            <p className="stat-label">words marked as known</p>
          </div>
          <button className="link-btn" onClick={onReset} type="button">
            Reset Spanish progress
          </button>
        </aside>
      </section>

      <div className="wrap">
        <div className="tier-grid">
          <section className="paper-panel sp-panel sp-both">
            <p className="eyebrow">Both tiers · F/H</p>
            <h2>Foundation &amp; Higher</h2>
            <p className="paper-time">{formatCount(BOTH)} words · needed for Higher too</p>
            <p className="paper-blurb">
              AQA lists these on the Foundation and Higher papers. Higher tier assumes all of them,
              so do not skip this set.
            </p>
            <div className="paper-foot">
              <span>{formatCount(BOTH)} words</span>
              <span className="paper-foot-links">
                <a href="#/spanish/bank/both">Browse</a>
                <a href="#/spanish/drill/both">Drill →</a>
              </span>
            </div>
          </section>

          <section className="paper-panel sp-panel sp-higher">
            <p className="eyebrow">Higher tier only · H</p>
            <h2>Higher only</h2>
            <p className="paper-time">{formatCount(HIGHER_ONLY)} words · Higher papers only</p>
            <p className="paper-blurb">
              The extra vocabulary that AQA expects at Higher tier and not at Foundation. This is
              where the top grades are won.
            </p>
            <div className="paper-foot">
              <span>{formatCount(HIGHER_ONLY)} words</span>
              <span className="paper-foot-links">
                <a href="#/spanish/bank/higher-only">Browse</a>
                <a href="#/spanish/drill/higher-only">Drill →</a>
              </span>
            </div>
          </section>
        </div>

        <section className="themes">
          <p className="eyebrow">The specification, topic by topic</p>
          <h2 className="section-h">Three themes, nine topics</h2>
          <p className="section-lede">
            AQA sorts the list under three themes and nine topics. Many words belong to more than
            one topic, so the decks overlap.
          </p>

          <div className="theme-grid">
            {SPANISH_THEMES.map((theme) => (
              <section key={theme.id} className="paper-panel">
                <p className="eyebrow">{theme.label}</p>
                <h2>{theme.title}</h2>
                <p className="paper-blurb">{theme.blurb}</p>
                <ul className="paper-list">
                  {theme.topics.map((topicId) => (
                    <li key={topicId}>
                      <a href={`#/spanish/bank/${topicId}`}>
                        <span>{SPANISH_TOPICS[topicId].label}</span>
                        <span className="count">{spanishDeckCount(topicId)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="paper-foot">
                  <span>{formatCount(spanishDeckCount(theme.id))} words</span>
                  <a href={`#/spanish/drill/${theme.id}`}>Drill this theme →</a>
                </div>
              </section>
            ))}
          </div>

          <div className="extra-grid">
            {["general", "cultural"].map((deckId) => {
              const meta = spanishDeckMeta(deckId);
              return (
                <section key={deckId} className="paper-panel">
                  <p className="eyebrow">Also on the list</p>
                  <h2>{meta.label}</h2>
                  <p className="paper-blurb">{meta.blurb}</p>
                  <div className="paper-foot">
                    <span>{formatCount(spanishDeckCount(deckId))} words</span>
                    <span className="paper-foot-links">
                      <a href={`#/spanish/bank/${deckId}`}>Browse</a>
                      <a href={`#/spanish/drill/${deckId}`}>Drill →</a>
                    </span>
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="method">
          <p className="eyebrow">How to use this</p>
          <ol className="method-grid">
            <li>
              <span className="num">01</span>
              <h3>Read the bank</h3>
              <p>
                Every word on the AQA list with its English, part of speech, tier and the topics
                AQA files it under.
              </p>
            </li>
            <li>
              <span className="num">02</span>
              <h3>Flip, write, pick</h3>
              <p>
                Flashcards show one side and reveal the other. From memory shows only the English:
                type the Spanish yourself, accents included. Multiple choice gives four options and
                marks each answer on the spot.
              </p>
            </li>
            <li>
              <span className="num">03</span>
              <h3>Return to the misses</h3>
              <p>
                Progress is saved in this browser. Turn on “only ones I'm still learning” and clear
                the deck before the exam.
              </p>
            </li>
          </ol>
        </section>

        <p className="sp-source">
          Vocabulary: the AQA GCSE Spanish (8692) Higher tier list, from AQA’s official vocabulary
          spreadsheet for first exams in 2026 (Appendix 2 of the specification). AQA classes some
          words as General and others under more than one topic, so the topic decks overlap.
        </p>
      </div>
    </div>
  );
}
