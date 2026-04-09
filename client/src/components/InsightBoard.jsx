import { useAppContext } from "../context/AppContext";

const STATUSES = ["to do", "in progress", "done"];

export function InsightBoard() {
  const { insights, updateInsightStatus } = useAppContext();

  return (
    <div className="insight-layout">
      <section className="card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Clustering</p>
            <h2>Similar feedback</h2>
          </div>
        </div>

        <div className="stack">
          {insights.clusters.map((cluster) => (
            <article className="feedback-item" key={cluster.id}>
              <div className="feedback-header">
                <div>
                  <h3>{cluster.label}</h3>
                  <p className="muted">{cluster.count} linked feedback items</p>
                </div>
                <select
                  value={cluster.status}
                  onChange={(event) =>
                    updateInsightStatus(cluster.id, event.target.value)
                  }
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <p>{cluster.headline}</p>

              <div className="tag-list">
                {cluster.commonTags.map((tag) => (
                  <span className="tag-pill active" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="stack compact">
                {cluster.examples.map((example) => (
                  <div className="mini-card" key={example.id}>
                    {example.title}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Frequency</p>
            <h2>Most common problems</h2>
          </div>
        </div>

        <div className="stack">
          {insights.frequentProblems.map((problem) => (
            <div className="problem-row" key={problem.label}>
              <div>
                <strong>{problem.label}</strong>
                <p className="muted">Mentioned in {problem.count} entries</p>
              </div>
              <div
                className="problem-bar"
                style={{ width: `${problem.count * 18 + 20}px` }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

