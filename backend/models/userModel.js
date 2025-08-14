import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Role from "./roleModel.js";

const User = sequelize.define("User", {
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
});

// FK: user.roleId -> roles.id
User.belongsTo(Role, { foreignKey: "roleId" });

export default User;
