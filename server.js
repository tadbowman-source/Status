const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint for custom order inquiries
app.post('/api/custom-order', async (req, res) => {
  try {
    const { name, email, phone, type, details, timeline } = req.body;

    // Validation
    if (!name || !email || !type || !details) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // In production, this would:
    // 1. Store in a database
    // 2. Send email notification
    // 3. Integrate with CRM

    console.log('Custom Order Inquiry Received:', {
      name,
      email,
      phone,
      type,
      details,
      timeline,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Thank you for your custom order inquiry! We will contact you within 24 hours.'
    });

  } catch (error) {
    console.error('Custom order error:', error);
    res.status(500).json({ error: 'Failed to process inquiry' });
  }
});

// API endpoint for contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    console.log('Contact Form Submission:', {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'Thank you for contacting us! We will respond soon.'
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// API endpoint for Stripe checkout (placeholder for future implementation)
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // TODO: Integrate with Stripe
    // const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    // const session = await stripe.checkout.sessions.create({...});

    console.log('Checkout initiated for items:', cartItems);

    res.json({
      success: true,
      message: 'Stripe integration coming soon!',
      // checkoutUrl: session.url
    });

  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve index.html for all other routes (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   Rearview Pottery - Server Running        ║
║                                            ║
║   🌐 http://localhost:${PORT}              ║
║                                            ║
║   Modern e-commerce for handcrafted art    ║
╚════════════════════════════════════════════╝
  `);
});
