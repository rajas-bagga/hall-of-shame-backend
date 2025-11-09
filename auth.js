// middleware/auth.js
const jwt = require('jsonwebtoken');
require('dotenv').config();

function authenticateToken(req, res, next) {
  var token = String(req.headers['authorization']).split(' ')[1];
  // console.log(token)
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Failed to authenticate token' });
    }
    // console.log("Token verified");

    req.user = decoded;
    next(); // Move to the next middleware or route handler
  });
}

module.exports = authenticateToken;
