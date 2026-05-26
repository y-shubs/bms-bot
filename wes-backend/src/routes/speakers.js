const router = require('express').Router();
const { Speaker, Session } = require('../models');

// GET /api/speakers — public list of visible speakers
router.get('/', async (req, res, next) => {
  try {
    const speakers = await Speaker.findAll({
      where: { isVisible: true },
      order: [['displayOrder', 'ASC'], ['name', 'ASC']],
      include: [{ association: 'sessions', where: { isVisible: true }, required: false }],
    });
    res.json(speakers);
  } catch (err) {
    next(err);
  }
});

// GET /api/speakers/:id — public single speaker
router.get('/:id', async (req, res, next) => {
  try {
    const speaker = await Speaker.findOne({
      where: { id: req.params.id, isVisible: true },
      include: [{ association: 'sessions', where: { isVisible: true }, required: false }],
    });
    if (!speaker) return res.status(404).json({ error: 'Speaker not found.' });
    res.json(speaker);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
