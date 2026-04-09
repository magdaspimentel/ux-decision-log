import crypto from "node:crypto";
import { Router } from "express";
import { store } from "../data/store.js";
import { buildSummary } from "../lib/insights.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", (req, res) => {
  const feedback = store.feedback.filter((item) => item.userId === req.user.id);
  res.json(feedback);
});

router.post("/", (req, res) => {
  const { title, description, tags = [], source = "Manual entry" } = req.body;

  if (!title || !description) {
    return res
      .status(400)
      .json({ message: "Title and description are required." });
  }

  const feedback = {
    id: crypto.randomUUID(),
    userId: req.user.id,
    title,
    description,
    tags,
    source,
    createdAt: new Date().toISOString(),
  };

  store.feedback.unshift(feedback);
  return res.status(201).json(feedback);
});

router.patch("/:id", (req, res) => {
  const feedback = store.feedback.find(
    (item) => item.id === req.params.id && item.userId === req.user.id,
  );

  if (!feedback) {
    return res.status(404).json({ message: "Feedback entry not found." });
  }

  feedback.tags = req.body.tags || feedback.tags;
  feedback.title = req.body.title || feedback.title;
  feedback.description = req.body.description || feedback.description;
  feedback.source = req.body.source || feedback.source;

  return res.json(feedback);
});

router.get("/summary/ai", (req, res) => {
  const feedback = store.feedback.filter((item) => item.userId === req.user.id);
  return res.json(buildSummary(feedback));
});

export default router;

