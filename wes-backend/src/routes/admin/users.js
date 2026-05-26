const router = require('express').Router();
const { User, Registration } = require('../../models');

// GET /api/admin/users — list all users
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const { count, rows } = await User.findAndCountAll({
      attributes: ['id', 'name', 'email', 'avatar', 'role', 'provider', 'createdAt'],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit),
    });
    res.json({ total: count, page: parseInt(page), limit: parseInt(limit), data: rows });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/users/:id/role — promote/demote user
router.patch('/:id/role', async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['attendee', 'admin'].includes(role)) {
      return res.status(422).json({ error: 'Invalid role.' });
    }
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    await user.update({ role });
    res.json({ id: user.id, email: user.email, role: user.role });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
