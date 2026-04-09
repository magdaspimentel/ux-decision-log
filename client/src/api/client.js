const API_URL = "http://localhost:4000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("productpulse-token");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
}

export const api = {
  login: (payload) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  register: (payload) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  fetchFeedback: () => request("/feedback"),
  createFeedback: (payload) =>
    request("/feedback", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateFeedback: (id, payload) =>
    request(`/feedback/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  fetchSummary: () => request("/feedback/summary/ai"),
  fetchInsights: () => request("/insights"),
  updateInsightStatus: (id, status) =>
    request(`/insights/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

