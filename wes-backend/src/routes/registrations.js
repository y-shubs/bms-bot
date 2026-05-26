const router = require('express').Router();
const { body } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { Registration, Payment } = require('../models');

// POST /api/registrations — create a pending registration (requires auth)
router.post(
  '/',
  authenticate,
  [
    body('ticketType').isIn(['general', 'vip', 'virtual']),
    body('attendeeName').trim().notEmpty(),
    body('attendeeEmail').isEmail().normalizeEmail(),
    body('attendeePhone').optional().trim(),
    body('company').optional().trim(),
    body('jobTitle').optional().trim(),
    body('dietaryRequirements').optional().trim(),
  ],
  validate,
  async (req, res, next) => {
    try {
      const existing = await Registration.findOne({
        where: { userId: req.user.id, status: ['pending', 'confirmed'] },
      });
      if (existing) {
        return res.status(409).json({ error: 'You already have an active registration.', registrationId: existing.id });
      }

      const registration = await Registration.create({
        userId: req.user.id,
        ticketType: req.body.ticketType,
        attendeeName: req.body.attendeeName,
        attendeeEmail: req.body.attendeeEmail,
        attendeePhone: req.body.attendeePhone,
        company: req.body.company,
        jobTitle: req.body.jobTitle,
        dietaryRequirements: req.body.dietaryRequirements,
        confirmationCode: `WES-${uuidv4().slice(0, 8).toUpperCase()}`,
        status: 'pending',
      });

      res.status(201).json(registration);
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/registrations/my — current user's registration
router.get('/my', authenticate, async (req, res, next) => {
  try {
    const registration = await Registration.findOne({
      where: { userId: req.user.id },
      include: [{ association: 'payment', required: false }],
      order: [['createdAt', 'DESC']],
    });
    if (!registration) return res.status(404).json({ error: 'No registration found.' });
    res.json(registration);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/registrations/:id — cancel own registration
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const registration = await Registration.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!registration) return res.status(404).json({ error: 'Registration not found.' });
    if (registration.status === 'confirmed') {
      return res.status(400).json({ error: 'Confirmed registrations cannot be self-cancelled. Contact support.' });
    }
    await registration.update({ status: 'cancelled' });
    res.json({ message: 'Registration cancelled.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
