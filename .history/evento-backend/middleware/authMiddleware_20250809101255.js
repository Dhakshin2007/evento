const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from header
  const token = req.header('x-auth-token');

  // Check if not token
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Verify token
  try {
    const decoded = jwt.verify(token, '5ea22622e009e2fdd8345594fa9e2b6bb16460e9c735a303ba03e4c6fb7b28f8adca7fb9f8667348e9b0c1eb59238808c6110e649173015f3e27d11581469525
P');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};