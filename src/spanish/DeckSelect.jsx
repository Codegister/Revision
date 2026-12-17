import { SPANISH_DECK_GROUPS, formatCount, spanishDeckMeta, spanishDeckCount } from "./data.js";

export default function DeckSelect({ value, onChange }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {SPANISH_DECK_GROUPS.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.ids.map((deckId) => (
            <option key={deckId} value={deckId}>
              {spanishDeckMeta(deckId).label} ({formatCount(spanishDeckCount(deckId))})
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
