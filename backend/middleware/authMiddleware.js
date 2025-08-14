import jwt from "jsonwebtoken";

export const authMiddleware = (req, _res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return next({ statusCode: 401, message: "No token" });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return next({ statusCode: 401, message: "Invalid token" });
    req.user = decoded; // { id, role }
    next();
  });
};
