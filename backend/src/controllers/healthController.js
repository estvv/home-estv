const health = (req, res) => {
  res.json({ status: 'ok', commit: process.env.APP_COMMIT || 'dev' });
};

module.exports = { health };
