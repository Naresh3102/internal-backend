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

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        console.log("User not found in request");

        return res.status(401).json({
          message: "Session expired. Login again",
        });
      }

      const role = user.role;

      console.log(allowedRoles);

      if (!allowedRoles.includes(role)) {
        return res.status(403).json({
          message: "You don't have access",
        });
      }

      next();
    } catch (error) {
      console.log(error.message);

      res.status(500).json({
        message: "Something went wrong",
      });
    }
  };
};

const isAdmin = async (req, res, next) => {
  try {
    const user = req.user;

    if (!user) {
      console.log("User not found in request");

      return res.status(401).json({
        message: "Session expired. Login again",
      });
    }

    const role = user.role;

    if (role != "admin") {
      return res.status(403).json({
        message: "You don't have access",
      });
    }

    next();
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

module.exports = { protect, isAdmin, authorize };
