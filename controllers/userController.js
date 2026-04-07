const User = require("../models/User");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    //   if (users.length == 0) {
    //     return res.status(404).json({
    //       message: "No users found",
    //     });
    //   }

    res.json({
      users,
      message: "fetched succesfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, age, email } = req.body;

    const newUser = await User.create({ name, age, email });

    res.status(201).json({
      user: newUser,
      message: "User created",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const loggedUser = req.user;

    if (loggedUser.role !== "admin" && loggedUser._id !== userId) {
      return res.status(403).json({
        message: "You don't have access to view this user",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    console.log(error);

    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid userId",
      });
    }

    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, age, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        age,
        email,
      },
      { returnDocument: "after", runValidators: true },
    ).select("-__v -role");

    if (!updatedUser) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.json({
      user: updatedUser,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { email } = req.body;

    const user = await User.findByIdAndDelete(userId);
    const user1 = await User.findOneAndDelete({ email });

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.status(204).json();
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

module.exports = {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
};
