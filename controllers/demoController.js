const demoget = (req, res) => {
  console.log("Getting request");
  const data = [1, 2, 2, 3];

  if (data.length > 3) {
    res.status(200).json(data);
    return;
  }

  res.status(400).json({
    message: "fail",
  });
};

const demopost = (req, res) => {
  console.log("Getting request duplicate");

  res.status(400).json({
    message: "Working fine duplicate",
    time: new Date(),
  });
};

module.exports = { demoget, demopost };
