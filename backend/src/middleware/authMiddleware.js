const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  let token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  token = token.split(" ")[1]; // "Bearer <token>"

  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    else{
        req.user = decoded; // token ka payload request me daal diya
         next(); 
    }
    //
  });
};

module.exports = verifyToken;
