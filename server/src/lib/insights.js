const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "into",
  "have",
  "users",
  "user",
  "they",
  "their",
  "were",
  "when",
  "what",
  "been",
  "said",
  "took",
  "than",
  "does",
  "often",
  "feel",
  "want",
  "able",
  "about",
]);

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

function topKeywords(feedback) {
  const counts = new Map();

  feedback.forEach((item) => {
    normalize(`${item.title} ${item.description}`).forEach((word) => {
      counts.set(word, (counts.get(word) || 0) + 1);
    });
  });

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([word]) => word);
}

function clusterFeedback(feedback, statuses) {
  const clusters = new Map();

  feedback.forEach((item) => {
    const clusterKey = item.tags[0] || "general";
    const label = clusterKey.replace(/-/g, " ");
    const existing = clusters.get(clusterKey) || {
      id: clusterKey,
      label,
      feedbackIds: [],
      entries: [],
      status: statuses[clusterKey] || "to do",
    };

    existing.feedbackIds.push(item.id);
    existing.entries.push(item);
    clusters.set(clusterKey, existing);
  });

  return [...clusters.values()]
    .map((cluster) => ({
      id: cluster.id,
      label: cluster.label,
      count: cluster.entries.length,
      status: statuses[cluster.id] || cluster.status || "to do",
      commonTags: [...new Set(cluster.entries.flatMap((entry) => entry.tags))],
      headline:
        cluster.entries[0]?.title || "Recurring feedback theme identified",
      examples: cluster.entries.slice(0, 3).map((entry) => ({
        id: entry.id,
        title: entry.title,
      })),
    }))
    .sort((a, b) => b.count - a.count);
}

function mostFrequentProblems(feedback) {
  const tagCounts = new Map();

  feedback.forEach((item) => {
    item.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  return [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag, count]) => ({
      label: tag.replace(/-/g, " "),
      count,
    }));
}

export function buildSummary(feedback) {
  if (!feedback.length) {
    return {
      overview:
        "No feedback yet. Add a few entries to generate issue summaries and insights.",
      keywords: [],
      actions: [],
    };
  }

  const keywords = topKeywords(feedback);
  const frequentProblems = mostFrequentProblems(feedback);
  const topTags = frequentProblems.map((item) => item.label).join(", ");

  return {
    overview: `The strongest feedback themes point to ${topTags}. Teams should prioritize the repeated friction around ${keywords
      .slice(0, 3)
      .join(", ")}.`,
    keywords,
    actions: frequentProblems.slice(0, 3).map((item) => ({
      title: `Review ${item.label} issues`,
      detail: `${item.count} feedback entries mention this theme.`,
    })),
  };
}

export function buildInsights(feedback, statuses = {}) {
  return {
    clusters: clusterFeedback(feedback, statuses),
    frequentProblems: mostFrequentProblems(feedback),
  };
}

