export const roleMiddleware = (allowed) => (req, _res, next) => {
  if (!allowed.includes(req.user.role)) {
    return next({ statusCode: 403, message: "Access denied" });
  }
  next();
};
