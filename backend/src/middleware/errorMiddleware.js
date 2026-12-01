export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const status = Number(err.statusCode || err.status) || 500;
  const productionServerError = process.env.NODE_ENV === 'production' && status >= 500;
  const message = productionServerError
    ? 'Internal server error.'
    : err.message || 'Internal server error.';

  if (status >= 500) {
    console.error('API request failed:', err.message);
  }

  return res.status(status).json({ success: false, message });
};
