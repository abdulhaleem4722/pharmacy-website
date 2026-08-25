const jwt = require('jsonwebtoken');

// Check karo user login hai ya nahi
function verifyToken(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ error: 'Login karo pehle' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token invalid ya expire ho gaya' });
  }
}

// Check karo user admin hai ya nahi
function isAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Sirf admin ye kaam kar sakta hai' });
  }
  next();
}

module.exports = { verifyToken, isAdmin };