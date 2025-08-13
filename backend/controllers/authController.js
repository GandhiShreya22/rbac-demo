import jwt from "jsonwebtoken";
import { users } from "../data/users.js";

export const loginUser = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};

export const getUserProfile = (req, res) => {
  // Since authMiddleware sets req.user from token
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({ id: user.id, username: user.username, role: user.role });
};
