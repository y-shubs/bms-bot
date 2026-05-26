const router = require('express').Router();
const passport = require('passport');
const { issueToken } = require('../middleware/auth');

const oauthCallback = (req, res) => {
  const token = issueToken(req.user);
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
  res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
};

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/auth/error` }), oauthCallback);

// LinkedIn OAuth
router.get('/linkedin', passport.authenticate('linkedin', { session: false }));
router.get('/linkedin/callback', passport.authenticate('linkedin', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/auth/error` }), oauthCallback);

// Get current user from token
const { authenticate } = require('../middleware/auth');
router.get('/me', authenticate, (req, res) => {
  const { id, name, email, avatar, role } = req.user;
  res.json({ id, name, email, avatar, role });
});

module.exports = router;
