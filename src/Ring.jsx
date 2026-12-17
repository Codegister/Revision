export default function Ring({ pct }) {
  return (
    <div className="ring" style={{ "--pct": String(pct) }} aria-hidden="true">
      <span>{pct}%</span>
    </div>
  );
}
