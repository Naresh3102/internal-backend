const express = require("express");
const demoRouter = require("./routes/demoRoutes");

const app = express();

app.use("/demo", demoRouter);

app.use("/{*a}", (req, res) => {
  res.status(404).json({
    message: "Route not found. try something else",
  });
});

app.listen(3000, () => {
  console.log("Server is running");
});
