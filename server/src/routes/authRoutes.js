import crypto from "node:crypto";
import { Router } from "express";
import { seedSession, store } from "../data/store.js";

const router = Router();

function buildAuthResponse(user, token) {
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  };
}

router.get("/seed", (_req, res) => {
  res.json(seedSession);
});

router.post("/register", (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  const existingUser = store.users.find((user) => user.email === email);

  if (existingUser) {
    return res.status(409).json({ message: "Email already in use." });
  }

  const user = {
    id: crypto.randomUUID(),
    email,
    password,
    name: name || email.split("@")[0],
  };

  const token = crypto.randomUUID();

  store.users.push(user);
  store.sessions.push({ token, userId: user.id });

  return res.status(201).json(buildAuthResponse(user, token));
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = store.users.find(
    (entry) => entry.email === email && entry.password === password,
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = crypto.randomUUID();
  store.sessions.push({ token, userId: user.id });

  return res.json(buildAuthResponse(user, token));
});

export default router;

