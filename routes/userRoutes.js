const express = require("express");
const {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddlewares");

const userRouter = express.Router();

userRouter.get("/", protect, getAllUsers);
userRouter.post("/", protect, createUser);
userRouter.get("/:userId", getUserById);
userRouter.put("/:userId", updateUser);
userRouter.delete("/:userId", deleteUser);

module.exports = userRouter;
