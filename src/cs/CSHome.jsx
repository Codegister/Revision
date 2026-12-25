import Ring from "../Ring.jsx";
import {
  CS_PAPERS,
  CS_TOPICS,
  CS_TOPIC_ORDER,
  csCards,
  csPaperTotals,
  csQuestions,
  csTopicTotals,
  csTotals,
  formatCount,
} from "./data.js";

function topicKnown(topic, progress) {
  const cards = csCards.filter((card) => card.topic === topic && progress[card.id] === "known").length;
  const quiz = csQuestions.filter((q) => q.topic === topic && progress[q.id] === "known").length;
  return cards + quiz;
}

function paperKnown(paperId, progress) {
  const cards = csCards.filter((card) => card.paper === paperId && progress[card.id] === "known").length;
  const quiz = csQuestions.filter((q) => q.paper === paperId && progress[q.id] === "known").length;
  return cards + quiz;
}

export default function CSHome({ progress, onReset }) {
  const known = paperKnown("paper1", progress) + paperKnown("paper2", progress);
  const pct = csTotals.all ? Math.round((known / csTotals.all) * 100) : 0;

  return (
    <div className="cs-home">
      <section className="hero wrap">
        <div>
          <p className="eyebrow">OCR GCSE Computer Science · J277</p>
          <h1>
            Know the machine.
            <br />
            <em>Write the code.</em>
          </h1>
          <p className="lede">
            The whole OCR J277 specification, split into Paper 1 (Computer systems) and Paper 2
            (Computational thinking, algorithms and programming): {csTotals.cards} flashcards and{" "}
            {csTotals.quiz} multiple-choice questions across {CS_TOPIC_ORDER.length} topic decks.
            Every section of the specification is covered, with an explanation for every quiz
            answer.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#/cs/quiz">
              Start the multiple-choice quiz
            </a>
            <a className="btn outline" href="#/cs/cards">
              Revise with flashcards
            </a>
            <a className="btn outline" href="#/cs/paper1">
              Paper 1 topics
            </a>
            <a className="btn outline" href="#/cs/paper2">
              Paper 2 topics
            </a>
          </div>
        </div>

        <aside className="stat-panel">
          <Ring pct={pct} />
          <div>
            <p className="stat-value">
              {formatCount(known)} <span>/ {formatCount(csTotals.all)}</span>
            </p>
            <p className="stat-label">cards and questions marked as known</p>
          </div>
          <button className="link-btn" onClick={onReset} type="button">
            Reset CS progress
          </button>
        </aside>
      </section>

      <div className="wrap">
        <div className="papers cs-papers">
          {CS_PAPERS.map((paper) => {
            const totals = csPaperTotals(paper.id);
            const paperDone = paperKnown(paper.id, progress);
            const paperPct = totals.all ? Math.round((paperDone / totals.all) * 100) : 0;
            return (
              <section key={paper.id} className={`paper-panel cs-panel ${paper.id}`}>
                <p className="eyebrow">
                  {paper.code} · {paper.label}
                </p>
                <h2>{paper.title}</h2>
                <p className="paper-time">{paper.time}</p>
                <p className="paper-blurb">{paper.blurb}</p>
                <ul className="paper-list cs-module-list">
                  {paper.modules.map((mod) => (
                    <li key={mod.id}>
                      <a href={`#/cs/${paper.id}`}>
                        <span>
                          <strong>{mod.id}</strong> {mod.title}
                        </span>
                        <span className="count">
                          {mod.topics.length} {mod.topics.length === 1 ? "topic" : "topics"}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="bar cs-paper-bar">
                  <i style={{ width: `${paperPct}%` }} />
                </div>
                <p className="cs-paper-progress">
                  {formatCount(paperDone)} of {formatCount(totals.all)} known
                </p>
                <div className="paper-foot">
                  <span>
                    {totals.cards} flashcards · {totals.quiz} quiz questions
                  </span>
                  <span className="paper-foot-links">
                    <a href={`#/cs/cards/${paper.id}`}>Flashcards</a>
                    <a href={`#/cs/quiz/${paper.id}`}>Quiz →</a>
                  </span>
                </div>
              </section>
            );
          })}
        </div>

        <section className="cs-topics">
          <p className="eyebrow">The specification, topic by topic</p>
          <h2 className="section-h">Two papers, {CS_TOPIC_ORDER.length} topic decks</h2>
          <p className="section-lede">
            Every section of the OCR J277 specification has its own flashcard deck and quiz. Drill a
            single topic here, or open a paper to track your progress through each module.
          </p>

          <div className="cs-topic-grid">
            {CS_PAPERS.map((paper) => (
              <section key={paper.id} className={`cs-paper-topics ${paper.id}`}>
                <p className="eyebrow">
                  {paper.label} · {paper.code}
                </p>
                <h3>{paper.title}</h3>
                {paper.modules.map((mod) => (
                  <div key={mod.id} className="cs-module-block">
                    <p className="cs-module-title">
                      <span>{mod.id}</span>
                      {mod.title}
                    </p>
                    <ul className="cs-topic-list">
                      {mod.topics.map((topic) => {
                        const info = CS_TOPICS[topic];
                        return (
                          <li key={topic}>
                            <span className="cs-topic-name">
                              <span className="cs-code">{info.code}</span>
                              {info.title}
                            </span>
                            <span className="cs-topic-links">
                              <a href={`#/cs/cards/${topic}`}>Cards</a>
                              <a href={`#/cs/quiz/${topic}`}>Quiz</a>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </section>

        <section className="method">
          <p className="eyebrow">How to use this</p>
          <ol className="method-grid">
            <li>
              <span className="num">01</span>
              <h3>Cover the whole spec</h3>
              <p>
                Every section from 1.1 to 2.5 has its own deck, so you can revise by paper, by module
                or by one small topic at a time.
              </p>
            </li>
            <li>
              <span className="num">02</span>
              <h3>Flip, then quiz</h3>
              <p>
                Flashcards ask you to recall the idea before you reveal it. The quiz gives four
                options and explains why the answer is right, whether you get it right or wrong.
              </p>
            </li>
            <li>
              <span className="num">03</span>
              <h3>Return to the misses</h3>
              <p>
                Wrong quiz answers and “Again” cards go into your learning pile. Use Rescue 5 from
                the Today card for a quick round of just those.
              </p>
            </li>
          </ol>
        </section>

        <p className="sp-source cs-source">
          Content follows the OCR GCSE (9-1) Computer Science J277 specification (first assessment
          2022), Paper 1 (Computer systems, sections 1.1–1.6) and Paper 2 (Computational thinking,
          algorithms and programming, sections 2.1–2.5). Section 1.2.4 is split into four decks
          (numbers, characters, images and sound). Check any details against your own textbook and
          your teacher's guidance before the exam.
        </p>
      </div>
    </div>
  );
}

export function CSPaperPage({ paperId, progress }) {
  const paper = CS_PAPERS.find((entry) => entry.id === paperId);
  if (!paper) return null;
  const totals = csPaperTotals(paper.id);

  return (
    <div className={`wrap page cs-page cs-paper-page ${paper.id}`}>
      <a className="back" href="#/cs">
        ← Computer Science overview
      </a>
      <header className="page-head cs-paper-head">
        <p className="eyebrow">
          OCR J277 · {paper.code} · {paper.label}
        </p>
        <h1>{paper.title}</h1>
        <p className="paper-time">{paper.time}</p>
        <p className="page-lede">{paper.blurb}</p>
        <div className="hero-actions">
          <a className="btn" href={`#/cs/quiz/${paper.id}`}>
            Quiz all {formatCount(totals.quiz)} questions
          </a>
          <a className="btn outline" href={`#/cs/cards/${paper.id}`}>
            Flashcards ({formatCount(totals.cards)})
          </a>
        </div>
      </header>

      {paper.modules.map((mod) => (
        <section key={mod.id} className="cs-module-section">
          <h2>
            <span>{mod.id}</span>
            {mod.title}
          </h2>
          <div className="cs-paper-topic-grid">
            {mod.topics.map((topic) => {
              const info = CS_TOPICS[topic];
              const count = csTopicTotals(topic);
              const done = topicKnown(topic, progress);
              const total = count.cards + count.quiz;
              const pct = total ? Math.round((done / total) * 100) : 0;
              return (
                <article key={topic} className="cs-topic-card">
                  <div className="cs-topic-card-head">
                    <span className="cs-code">{info.code}</span>
                    <span className="cs-topic-known">
                      {done} / {total} known
                    </span>
                  </div>
                  <h3>{info.title}</h3>
                  <p>{info.blurb}</p>
                  <div className="bar">
                    <i style={{ width: `${pct}%` }} />
                  </div>
                  <p className="cs-topic-meta">
                    <span>{count.cards} flashcards</span>
                    <span>{count.quiz} quiz questions</span>
                  </p>
                  <div className="cs-topic-card-links">
                    <a href={`#/cs/cards/${topic}`}>Flashcards</a>
                    <a className="primary" href={`#/cs/quiz/${topic}`}>
                      Quiz →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
