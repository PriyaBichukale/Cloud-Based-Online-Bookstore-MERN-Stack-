const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// @route   POST /api/orders
// @desc    Place a new order
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, total_price } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order items cannot be empty' });
    }

    const order = new Order({
      user_id: req.user.id,
      items,
      total_price
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders
// @desc    Get logged in user's orders
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user_id: req.user.id }).sort({ order_date: -1 }).populate('items.book_id');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders/all
// @desc    Get all orders (Admin)
router.get('/all', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ order_date: -1 }).populate('user_id', 'name email').populate('items.book_id');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
