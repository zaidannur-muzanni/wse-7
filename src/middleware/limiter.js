const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit (sesuai .env logic)
  max: 100, // Limit 100 request per IP
  message: {
    status: "fail",
    message: "Terlalu banyak request dari IP ini, coba lagi dalam 15 menit."
  },
  standardHeaders: true, // Info rate limit di header response
  legacyHeaders: false,
});

module.exports = limiter;