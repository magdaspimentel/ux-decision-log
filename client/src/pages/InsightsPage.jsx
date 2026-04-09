import { InsightBoard } from "../components/InsightBoard";

export function InsightsPage() {
  return (
    <div className="page-stack">
      <header>
        <p className="eyebrow">Insights</p>
        <h2>Group recurring pain points and track product decisions</h2>
      </header>

      <InsightBoard />
    </div>
  );
}

