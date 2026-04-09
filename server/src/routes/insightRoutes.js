import { Router } from "express";
import { store } from "../data/store.js";
import { buildInsights } from "../lib/insights.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", (req, res) => {
  const feedback = store.feedback.filter((item) => item.userId === req.user.id);
  res.json(buildInsights(feedback, store.insightStatuses));
});

router.patch("/:id/status", (req, res) => {
  const { status } = req.body;
  const allowed = ["to do", "in progress", "done"];

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: "Invalid status value." });
  }

  store.insightStatuses[req.params.id] = status;

  const feedback = store.feedback.filter((item) => item.userId === req.user.id);
  res.json(buildInsights(feedback, store.insightStatuses));
});

export default router;

