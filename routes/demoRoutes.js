const express = require("express");
const { demoget, demopost } = require("../controllers/demoController");

const demoRouter = express.Router();

demoRouter.get("/get", demoget);
demoRouter.post("/post", demopost);

module.exports = demoRouter;
