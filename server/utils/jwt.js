const jwt = require('jsonwebtoken');

const signToken = (payload) => {
  return jwt.sign(payload, process.env.JTW_SECRET, { expiresIn: process.env.JTW_EXPIRES_IN || '1h' });
}
const verifyToken = (token) => {
    return jwt.verify(token, process.env.JTW_SECRET)
}

module.exports = {
    signToken,
    verifyToken
}