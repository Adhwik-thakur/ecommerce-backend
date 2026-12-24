const Cart = require('../models/Cart');
const Order = require('../models/Order');

async function placeOrder(req, res) {
    try {
        const cart = await Cart.findOne({ user: req.userId }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'cart khaali hai' });
        }

        let total = 0;
        const orderItems = [];

        for (const item of cart.items) {
            const product = item.product;
            if (!product) {
                return res.status(400).json({ message: 'cart me ek product ab available nahi hai' });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({ message: product.name + ' ka stock kam hai' });
            }
            total += product.price * item.quantity;
            orderItems.push({
                product: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            });
        }

        const order = await Order.create({
            user: req.userId,
            items: orderItems,
            total: total
        });

        for (const item of cart.items) {
            item.product.stock -= item.quantity;
            await item.product.save();
        }

        cart.items = [];
        await cart.save();

        res.json({ message: 'order place ho gya', data: order });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ message: 'server me kuchh gadbad hai' });
    }
}

async function getOrders(req, res) {
    try {
        const orders = await Order.find({ user: req.userId });
        res.json(orders);
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ message: 'server me kuchh gadbad hai' });
    }
}

module.exports = { placeOrder, getOrders };