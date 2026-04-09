export function FeedbackList({ feedback }) {
  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Repository</p>
          <h2>Feedback entries</h2>
        </div>
        <span className="metric">{feedback.length} total</span>
      </div>

      <div className="stack">
        {feedback.map((item) => (
          <article className="feedback-item" key={item.id}>
            <div className="feedback-header">
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.source}</p>
              </div>
              <span className="timestamp">
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p>{item.description}</p>
            <div className="tag-list">
              {item.tags.map((tag) => (
                <span className="tag-pill active" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

