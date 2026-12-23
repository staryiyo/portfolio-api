const REQUIRED_FIELDS = ['name', 'email', 'title', 'bio'];

const validateProfile = (req, res, next) => {
  const body = req.body || {};

  const missing = REQUIRED_FIELDS.filter(
    (field) => typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (missing.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: `Missing or empty required fields: ${missing.join(', ')}`
    });
  }

  if (!body.email.includes('@')) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Email must be a valid email address'
    });
  }

  next();
};

module.exports = validateProfile;