import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import Role from "../models/roleModel.js";

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email }, include: { model: Role } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const payload = { id: user.id, role: user.Role.name };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    // Frontend expects { token, role }
    res.json({ token, role: user.Role.name });
  } catch (e) {
    next(e);
  }
};

export const me = async (req, res, next) => {
  try {
    // req.user injected by authMiddleware
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "email"],
      include: { model: Role, attributes: ["name"] },
    });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ id: user.id, email: user.email, role: user.Role.name });
  } catch (e) {
    next(e);
  }
};
