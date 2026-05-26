const router = require('express').Router();
const { Session, Speaker } = require('../models');

// GET /api/schedule — public schedule
router.get('/', async (req, res, next) => {
  try {
    const sessions = await Session.findAll({
      where: { isVisible: true },
      order: [['startTime', 'ASC'], ['displayOrder', 'ASC']],
      include: [{ association: 'speaker', attributes: ['id', 'name', 'title', 'company', 'photoUrl'], required: false }],
    });
    res.json(sessions);
  } catch (err) {
    next(err);
  }
});

// GET /api/schedule/:id — single session
router.get('/:id', async (req, res, next) => {
  try {
    const session = await Session.findOne({
      where: { id: req.params.id, isVisible: true },
      include: [{ association: 'speaker', required: false }],
    });
    if (!session) return res.status(404).json({ error: 'Session not found.' });
    res.json(session);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
