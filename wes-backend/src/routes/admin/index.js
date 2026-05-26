const router = require('express').Router();
const { authenticate, requireAdmin } = require('../../middleware/auth');

// All admin routes require authentication + admin role
router.use(authenticate, requireAdmin);

router.use('/speakers', require('./speakers'));
router.use('/schedule', require('./schedule'));
router.use('/registrations', require('./registrations'));
router.use('/users', require('./users'));

module.exports = router;
