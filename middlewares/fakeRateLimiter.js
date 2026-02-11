// let requestCount = 0;
// const MAX_REQUESTS = 5;

// const fakeRateLimiter = (req, res, next) => {
//   requestCount++;
//   if (requestCount > MAX_REQUESTS) {
//     return res.status(429).json({ error: 'Rate limit exceeded (simulated)' });
//   }
//   next();
// };

// export default fakeRateLimiter;
