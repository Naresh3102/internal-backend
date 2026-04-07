const express = require("express");
const {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const {
  protect,
  isAdmin,
  authorize,
} = require("../middlewares/authMiddlewares");

const userRouter = express.Router();

userRouter.get("/", protect, authorize("admin", "superadmin"), getAllUsers);
userRouter.post("/", protect, authorize("admin"), createUser);
userRouter.get("/:userId", protect, getUserById);
userRouter.put("/:userId", protect, isAdmin, updateUser);
userRouter.delete("/:userId", protect, isAdmin, deleteUser);

module.exports = userRouter;
