const router = require('express').Router();
const { body } = require('express-validator');
const { validate } = require('../../middleware/validate');
const { Session, Speaker } = require('../../models');

const sessionFields = [
  body('title').trim().notEmpty(),
  body('description').optional().trim(),
  body('speakerId').optional().isUUID(),
  body('startTime').isISO8601(),
  body('endTime').isISO8601(),
  body('venue').optional().trim(),
  body('sessionType').optional().isIn(['keynote', 'panel', 'workshop', 'networking', 'break']),
  body('isVisible').optional().isBoolean(),
  body('displayOrder').optional().isInt({ min: 0 }),
];

// GET /api/admin/schedule — all sessions
router.get('/', async (req, res, next) => {
  try {
    const sessions = await Session.findAll({
      order: [['startTime', 'ASC'], ['displayOrder', 'ASC']],
      include: [{ association: 'speaker', attributes: ['id', 'name', 'title', 'company'], required: false }],
    });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
});

// POST /api/admin/schedule
router.post('/', sessionFields, validate, async (req, res, next) => {
  try {
    const session = await Session.create(req.body);
    res.status(201).json(session);
  } catch (err) {
    next(err);
  }
});

// PUT /api/admin/schedule/:id
router.put('/:id', sessionFields, validate, async (req, res, next) => {
  try {
    const session = await Session.findByPk(req.params.id);
    if (!session) return res.status(404).json({ error: 'Session not found.' });
    await session.update(req.body);
    res.json(session);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/admin/schedule/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const session = await Session.findByPk(req.params.id);
    if (!session) return res.status(404).json({ error: 'Session not found.' });
    await session.destroy();
    res.json({ message: 'Session deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
