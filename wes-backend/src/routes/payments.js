const router = require('express').Router();
const { authenticate } = require('../middleware/auth');
const { stripe, TICKET_PRICES } = require('../config/stripe');
const { Registration, Payment } = require('../models');

// POST /api/payments/create-intent — create a Stripe PaymentIntent for a registration
router.post('/create-intent', authenticate, async (req, res, next) => {
  try {
    const { registrationId } = req.body;
    const registration = await Registration.findOne({
      where: { id: registrationId, userId: req.user.id, status: 'pending' },
    });
    if (!registration) {
      return res.status(404).json({ error: 'Pending registration not found.' });
    }

    const amount = TICKET_PRICES[registration.ticketType];
    if (!amount) {
      return res.status(400).json({ error: 'Invalid ticket type.' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      metadata: {
        registrationId: registration.id,
        userId: req.user.id,
        ticketType: registration.ticketType,
      },
    });

    await Payment.create({
      registrationId: registration.id,
      userId: req.user.id,
      stripePaymentIntentId: paymentIntent.id,
      amount,
      currency: 'usd',
      status: 'pending',
    });

    res.json({ clientSecret: paymentIntent.client_secret, amount });
  } catch (err) {
    next(err);
  }
});

// POST /api/payments/webhook — Stripe webhook (raw body required, set up in app.js)
router.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).json({ error: `Webhook error: ${err.message}` });
  }

  if (event.type === 'payment_intent.succeeded') {
    const intent = event.data.object;
    const payment = await Payment.findOne({ where: { stripePaymentIntentId: intent.id } });
    if (payment) {
      await payment.update({ status: 'succeeded', receiptUrl: intent.charges?.data?.[0]?.receipt_url || null });
      await Registration.update({ status: 'confirmed' }, { where: { id: payment.registrationId } });
    }
  }

  if (event.type === 'payment_intent.payment_failed') {
    const intent = event.data.object;
    const payment = await Payment.findOne({ where: { stripePaymentIntentId: intent.id } });
    if (payment) {
      await payment.update({ status: 'failed' });
    }
  }

  res.json({ received: true });
});

// GET /api/payments/my — current user's payment history
router.get('/my', authenticate, async (req, res, next) => {
  try {
    const payments = await Payment.findAll({
      where: { userId: req.user.id },
      include: [{ association: 'registration', attributes: ['id', 'ticketType', 'confirmationCode', 'status'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(payments);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
