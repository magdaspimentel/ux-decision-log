import { store } from "../data/store.js";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  const session = store.sessions.find((entry) => entry.token === token);

  if (!session) {
    return res.status(401).json({ message: "Invalid session token." });
  }

  const user = store.users.find((entry) => entry.id === session.userId);

  if (!user) {
    return res.status(401).json({ message: "User not found." });
  }

  req.user = user;
  req.token = token;
  next();
}

