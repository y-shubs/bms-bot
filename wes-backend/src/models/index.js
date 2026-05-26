const { sequelize } = require('../config/database');
const User = require('./User');
const Speaker = require('./Speaker');
const Session = require('./Session');
const Registration = require('./Registration');
const Payment = require('./Payment');

// Associations
Speaker.hasMany(Session, { foreignKey: 'speakerId', as: 'sessions' });
Session.belongsTo(Speaker, { foreignKey: 'speakerId', as: 'speaker' });

User.hasMany(Registration, { foreignKey: 'userId', as: 'registrations' });
Registration.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Registration.hasOne(Payment, { foreignKey: 'registrationId', as: 'payment' });
Payment.belongsTo(Registration, { foreignKey: 'registrationId', as: 'registration' });

User.hasMany(Payment, { foreignKey: 'userId', as: 'payments' });
Payment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = { sequelize, User, Speaker, Session, Registration, Payment };
