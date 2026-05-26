const notFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found.` });
};

const errorHandler = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const message = status < 500 ? err.message : 'Internal server error.';

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({ error: message });
};

module.exports = { notFound, errorHandler };
