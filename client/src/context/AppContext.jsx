import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("productpulse-user");
    return raw ? JSON.parse(raw) : null;
  });
  const [feedback, setFeedback] = useState([]);
  const [summary, setSummary] = useState(null);
  const [insights, setInsights] = useState({ clusters: [], frequentProblems: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isAuthenticated = Boolean(user);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    refreshData();
  }, [isAuthenticated]);

  async function refreshData() {
    setLoading(true);
    setError("");

    try {
      const [feedbackData, summaryData, insightData] = await Promise.all([
        api.fetchFeedback(),
        api.fetchSummary(),
        api.fetchInsights(),
      ]);

      setFeedback(feedbackData);
      setSummary(summaryData);
      setInsights(insightData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function persistSession(authData) {
    localStorage.setItem("productpulse-token", authData.token);
    localStorage.setItem("productpulse-user", JSON.stringify(authData.user));
    setUser(authData.user);
  }

  async function login(values) {
    const authData = await api.login(values);
    persistSession(authData);
    return authData;
  }

  async function register(values) {
    const authData = await api.register(values);
    persistSession(authData);
    return authData;
  }

  function logout() {
    localStorage.removeItem("productpulse-token");
    localStorage.removeItem("productpulse-user");
    setUser(null);
    setFeedback([]);
    setSummary(null);
    setInsights({ clusters: [], frequentProblems: [] });
  }

  async function addFeedback(values) {
    await api.createFeedback(values);
    await refreshData();
  }

  async function updateInsightStatus(id, status) {
    const updatedInsights = await api.updateInsightStatus(id, status);
    setInsights(updatedInsights);
  }

  return (
    <AppContext.Provider
      value={{
        addFeedback,
        error,
        feedback,
        insights,
        isAuthenticated,
        loading,
        login,
        logout,
        refreshData,
        register,
        summary,
        updateInsightStatus,
        user,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider.");
  }

  return context;
}

