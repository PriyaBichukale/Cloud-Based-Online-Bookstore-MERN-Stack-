const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');

// Using an in-memory or database cart approach?
// The assignment doesn't explicitly mandate a Cart collection. We can store cart in the frontend 
// or in the User model, or create a Cart model. For simplicity and robustness, we'll create a Cart model.
// Or we can just build the Cart directly. Let's create a robust cart model if needed or dynamic endpoint.
// Actually, storing it in frontend localStorage is very common for non-logged-in users.
// For logged in users, we can just save it to a Cart model or as part of User.
// Let's create a simple Cart model on the fly or just return dummy data if not strictly required in DB.
// Let's create a quick Cart model.

const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [
    {
      book_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
      quantity: { type: Number, required: true, default: 1 }
    }
  ]
});

const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);

// @route   GET /api/cart
router.get('/', authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user_id: req.user.id }).populate('items.book_id');
    if (!cart) {
      cart = new Cart({ user_id: req.user.id, items: [] });
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/cart/add
router.post('/add', authMiddleware, async (req, res) => {
  try {
    const { book_id, quantity } = req.body;
    let cart = await Cart.findOne({ user_id: req.user.id });
    
    if (!cart) {
      cart = new Cart({ user_id: req.user.id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.book_id.toString() === book_id);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      cart.items.push({ book_id, quantity: quantity || 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/cart/remove/:book_id
router.delete('/remove/:book_id', authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user_id: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(item => item.book_id.toString() !== req.params.book_id);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
