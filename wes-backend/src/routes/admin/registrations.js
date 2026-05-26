const router = require('express').Router();
const { Op } = require('sequelize');
const { Registration, User, Payment } = require('../../models');

// GET /api/admin/registrations — all registrations with filters
router.get('/', async (req, res, next) => {
  try {
    const { status, ticketType, page = 1, limit = 50 } = req.query;
    const where = {};
    if (status) where.status = status;
    if (ticketType) where.ticketType = ticketType;

    const { count, rows } = await Registration.findAndCountAll({
      where,
      include: [
        { association: 'user', attributes: ['id', 'name', 'email', 'avatar'] },
        { association: 'payment', required: false },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });

    res.json({ total: count, page: parseInt(page), limit: parseInt(limit), data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/registrations/stats — summary stats
router.get('/stats', async (req, res, next) => {
  try {
    const [total, confirmed, pending, cancelled] = await Promise.all([
      Registration.count(),
      Registration.count({ where: { status: 'confirmed' } }),
      Registration.count({ where: { status: 'pending' } }),
      Registration.count({ where: { status: 'cancelled' } }),
    ]);
    const byType = await Registration.findAll({
      attributes: ['ticketType', [Registration.sequelize.fn('COUNT', '*'), 'count']],
      group: ['ticketType'],
      raw: true,
    });
    res.json({ total, confirmed, pending, cancelled, byType });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/registrations/:id/status — update status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(422).json({ error: 'Invalid status.' });
    }
    const reg = await Registration.findByPk(req.params.id);
    if (!reg) return res.status(404).json({ error: 'Registration not found.' });
    await reg.update({ status });
    res.json(reg);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
