const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
  try {
    // const token = req.headers.authorization?.split(" ")[1];
    const token = req.cookies?.jwt;
    console.log(req.cookies);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    console.log(decoded);
    next();
  } catch (error) {
    res.status(401).json({
      message: "Session expired. Login again",
    });
  }
};

module.exports = { protect };
