// server/middleware/cors.js
const cors = require('cors');

const buildCorsMiddleware = () => {
  // get allowed origins from env (comma separated) or fallback to common dev hosts
  const raw = process.env.ALLOWED_ORIGINS || '';
  const allowedOrigins = raw === '*' 
    ? '*' 
    : (raw ? raw.split(',').map(s => s.trim()) : [
        'http://localhost:5174',
        'http://127.0.0.1:5174',
        'http://localhost:5173',
        'http://127.0.0.1:5173'
      ]);

  const corsOptions = {
    origin: function (origin, callback) {
      // allow requests with no origin (Postman, mobile apps, curl, same-origin)
      if (!origin) return callback(null, true);

      if (allowedOrigins === '*' || allowedOrigins.indexOf(origin) !== -1) {
        return callback(null, true);
      }
      console.warn('🚫 CORS Blocked:', origin);
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true,
    optionsSuccessStatus: 200,
    preflightContinue: false
  };

  // return an express middleware function that first runs cors()
  return (req, res, next) => {
    cors(corsOptions)(req, res, (err) => {
      if (err) {
        // if origin not allowed, respond with 403 and message
        res.status(403).json({ message: 'CORS Error: Not allowed by CORS', details: err.message });
      } else {
        // If this is an OPTIONS preflight, short-circuit successfully
        if (req.method === 'OPTIONS') {
          res.sendStatus(200);
        } else {
          next();
        }
      }
    });
  };
};

module.exports = buildCorsMiddleware();
