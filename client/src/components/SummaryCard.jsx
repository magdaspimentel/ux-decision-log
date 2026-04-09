export function SummaryCard({ summary }) {
  if (!summary) {
    return null;
  }

  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">AI summary</p>
          <h2>Key issues</h2>
        </div>
      </div>

      <p>{summary.overview}</p>

      <div className="summary-grid">
        <div>
          <p className="label">Keywords</p>
          <div className="tag-list">
            {summary.keywords.map((keyword) => (
              <span className="tag-pill" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="label">Suggested actions</p>
          <div className="stack">
            {summary.actions.map((action) => (
              <div className="mini-card" key={action.title}>
                <strong>{action.title}</strong>
                <p className="muted">{action.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

