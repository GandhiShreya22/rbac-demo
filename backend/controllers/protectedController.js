export const adminOnly = (_req, res) => {
  res.json({ message: "Hello Admin, full access granted." });
};

export const managerOnly = (_req, res) => {
  res.json({ message: "Hello Manager/Admin, limited access granted." });
};

export const profile = (req, res) => {
  res.json({ message: `Hello ${req.user.role}, this is your profile.` });
};
