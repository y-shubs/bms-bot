const router = require('express').Router();
const { body } = require('express-validator');
const { validate } = require('../../middleware/validate');
const { Speaker } = require('../../models');

const speakerFields = [
  body('name').trim().notEmpty(),
  body('title').trim().notEmpty(),
  body('company').trim().notEmpty(),
  body('bio').optional().trim(),
  body('photoUrl').optional().isURL(),
  body('linkedinUrl').optional().isURL(),
  body('twitterUrl').optional().isURL(),
  body('displayOrder').optional().isInt({ min: 0 }),
  body('isVisible').optional().isBoolean(),
];

// GET /api/admin/speakers — all speakers (including hidden)
router.get('/', async (req, res, next) => {
  try {
    const speakers = await Speaker.findAll({ order: [['displayOrder', 'ASC'], ['name', 'ASC']] });
    res.json(speakers);
  } catch (err) {
    next(err);
  }
});

// POST /api/admin/speakers
router.post('/', speakerFields, validate, async (req, res, next) => {
  try {
    const speaker = await Speaker.create(req.body);
    res.status(201).json(speaker);
  } catch (err) {
    next(err);
  }
});

// PUT /api/admin/speakers/:id
router.put('/:id', speakerFields, validate, async (req, res, next) => {
  try {
    const speaker = await Speaker.findByPk(req.params.id);
    if (!speaker) return res.status(404).json({ error: 'Speaker not found.' });
    await speaker.update(req.body);
    res.json(speaker);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/admin/speakers/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const speaker = await Speaker.findByPk(req.params.id);
    if (!speaker) return res.status(404).json({ error: 'Speaker not found.' });
    await speaker.destroy();
    res.json({ message: 'Speaker deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
