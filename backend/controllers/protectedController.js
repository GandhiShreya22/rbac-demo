export const adminAccess = (req, res) => {
  res.json({ message: "Welcome Admin! You have full access." });
};

export const managerAccess = (req, res) => {
  res.json({ message: "Welcome Manager! You have partial access." });
};

export const profileAccess = (req, res) => {
  res.json({ message: `Hello ${req.user.role}, this is your profile.` });
};
