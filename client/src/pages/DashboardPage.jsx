import { FeedbackForm } from "../components/FeedbackForm";
import { FeedbackList } from "../components/FeedbackList";
import { SummaryCard } from "../components/SummaryCard";
import { useAppContext } from "../context/AppContext";

export function DashboardPage() {
  const { error, feedback, loading, summary } = useAppContext();

  return (
    <div className="page-stack">
      <header>
        <p className="eyebrow">Dashboard</p>
        <h2>Capture feedback and scan the main UX issues</h2>
      </header>

      {error ? <p className="error-text">{error}</p> : null}
      {loading ? <p className="muted">Loading feedback data...</p> : null}

      <div className="dashboard-grid">
        <FeedbackForm />
        <SummaryCard summary={summary} />
      </div>

      <FeedbackList feedback={feedback} />
    </div>
  );
}

