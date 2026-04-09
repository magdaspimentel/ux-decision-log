import crypto from "node:crypto";

const defaultUserId = crypto.randomUUID();
const defaultToken = crypto.randomUUID();

export const store = {
  users: [
    {
      id: defaultUserId,
      email: "demo@productpulse.app",
      password: "demo1234",
      name: "Demo User",
    },
  ],
  sessions: [
    {
      token: defaultToken,
      userId: defaultUserId,
    },
  ],
  feedback: [
    {
      id: crypto.randomUUID(),
      userId: defaultUserId,
      title: "Users struggle to find export settings",
      description:
        "Three customers said the export action is buried in a secondary menu and took too long to discover.",
      tags: ["usability", "navigation"],
      source: "Interview notes",
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      userId: defaultUserId,
      title: "Mobile layout breaks on onboarding",
      description:
        "The second onboarding screen overflows on smaller phones and hides the continue button.",
      tags: ["bug", "mobile"],
      source: "Support ticket",
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      userId: defaultUserId,
      title: "Customers want saved dashboard filters",
      description:
        "Power users repeatedly asked for a way to save common filter combinations in the dashboard.",
      tags: ["feature-request", "dashboard"],
      source: "Feedback form",
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      userId: defaultUserId,
      title: "Search results feel inaccurate",
      description:
        "Users reported that search often misses exact matches unless they type the full product name.",
      tags: ["usability", "search"],
      source: "Beta testing",
      createdAt: new Date().toISOString(),
    },
    {
      id: crypto.randomUUID(),
      userId: defaultUserId,
      title: "Navigation labels are confusing",
      description:
        "Several participants were unsure whether Insights or Reports contained UX learnings and recurring problems.",
      tags: ["usability", "content"],
      source: "Interview notes",
      createdAt: new Date().toISOString(),
    },
  ],
  insightStatuses: {},
};

export const seedSession = {
  token: defaultToken,
  email: "demo@productpulse.app",
  password: "demo1234",
};

