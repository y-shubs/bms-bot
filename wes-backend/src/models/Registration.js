const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Registration = sequelize.define('Registration', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' },
  },
  ticketType: {
    type: DataTypes.ENUM('general', 'vip', 'virtual'),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'),
    defaultValue: 'pending',
  },
  confirmationCode: {
    type: DataTypes.STRING,
    unique: true,
  },
  attendeeName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  attendeeEmail: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isEmail: true },
  },
  attendeePhone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  company: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  jobTitle: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  dietaryRequirements: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'registrations',
  indexes: [{ fields: ['userId'] }, { fields: ['confirmationCode'] }],
});

module.exports = Registration;
