const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const demoRouter = require("./routes/demoRoutes");
const userRouter = require("./routes/userRoutes");
const authRouter = require("./routes/authRoutes");

dotenv.config();

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/demo", demoRouter);
app.use("/users", userRouter);
app.use("/auth", authRouter);

app.use("/{*a}", (req, res) => {
  res.status(404).json({
    message: "Route not found. try something else",
  });
});

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log("Server is running", process.env.PORT);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
