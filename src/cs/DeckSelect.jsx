import { CS_TOPIC_GROUPS, csDeckCount, csDeckMeta } from "./data.js";

export default function CSDeckSelect({ value, onChange, kind = "cards" }) {
  const count = (id) => csDeckCount(id, kind);
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      <optgroup label="Everything">
        {["all", "paper1", "paper2"].map((id) => (
          <option key={id} value={id}>
            {csDeckMeta(id).label} ({count(id)})
          </option>
        ))}
      </optgroup>
      {CS_TOPIC_GROUPS.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.ids.map((id) => (
            <option key={id} value={id}>
              {csDeckMeta(id).label} ({count(id)})
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
