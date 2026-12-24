const Cart = require('../models/Cart');
const Product = require('../models/Product');

async function addToCart(req, res) {
    const { productId, quantity } = req.body;
    if (!productId || !quantity) {
        return res.status(400).json({ message: 'productId aur quantity zaroori hain' });
    }
    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'product nahi mila' });
        }
        let cart = await Cart.findOne({ user: req.userId });
        if (!cart) {
            cart = new Cart({ user: req.userId, items: [] });
        }
        const existing = cart.items.find(
            (item) => item.product.toString() === productId
        );
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.items.push({ product: productId, quantity: quantity });
        }
        await cart.save();
        res.json({ message: 'cart me add ho gya', data: cart });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ message: 'server me kuchh gadbad hai' });
    }
}

async function getCart(req, res) {
    try {
        const cart = await Cart.findOne({ user: req.userId }).populate('items.product');
        if (!cart) {
            return res.json({ message: 'cart khaali hai', items: [] });
        }
        res.json(cart);
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ message: 'server me kuchh gadbad hai' });
    }
}

module.exports = { addToCart, getCart };