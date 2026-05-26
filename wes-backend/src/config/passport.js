const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const LinkedInStrategy = require('passport-linkedin-oauth2').Strategy;
const { User } = require('../models');

const findOrCreateUser = async (provider, profile) => {
  const email = profile.emails?.[0]?.value;
  if (!email) throw new Error('No email provided by OAuth provider');

  let user = await User.findOne({ where: { email } });
  if (user) return user;

  user = await User.create({
    email,
    name: profile.displayName,
    avatar: profile.photos?.[0]?.value || null,
    provider,
    providerId: profile.id,
  });
  return user;
};

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.OAUTH_CALLBACK_BASE_URL}/api/auth/google/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUser('google', profile);
        done(null, user);
      } catch (err) {
        done(err);
      }
    }
  )
);

passport.use(
  new LinkedInStrategy(
    {
      clientID: process.env.LINKEDIN_CLIENT_ID,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
      callbackURL: `${process.env.OAUTH_CALLBACK_BASE_URL}/api/auth/linkedin/callback`,
      scope: ['r_emailaddress', 'r_liteprofile'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUser('linkedin', profile);
        done(null, user);
      } catch (err) {
        done(err);
      }
    }
  )
);
