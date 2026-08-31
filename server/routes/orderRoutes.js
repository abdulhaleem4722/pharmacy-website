const express = require('express');
const Order = require('../models/Order');
const { verifyToken } = require('../middleware/authMiddleware');

const router = express.Router();

// CREATE — naya order place karna (customer ke liye, login zaroori)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { items, totalAmount, address, phone } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart khaali hai' });
    }

    if (!address || !phone) {
      return res.status(400).json({ error: 'Address aur phone zaroori hain' });
    }

    const newOrder = new Order({
      user: req.user.userId,
      items,
      totalAmount,
      address,
      phone
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order place ho gaya!', order: newOrder });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

// READ — apne saare orders dekhna (customer ke liye)
router.get('/my-orders', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

module.exports = router;