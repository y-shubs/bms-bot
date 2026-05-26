const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const TICKET_PRICES = {
  general: parseInt(process.env.TICKET_PRICE_GENERAL || '49900'),
  vip: parseInt(process.env.TICKET_PRICE_VIP || '99900'),
  virtual: parseInt(process.env.TICKET_PRICE_VIRTUAL || '19900'),
};

module.exports = { stripe, TICKET_PRICES };
