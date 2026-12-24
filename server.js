require('dotenv').config();
const dns = require('node:dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
const mongoose = require('mongoose');
const express = require('express');
const User = require('./models/User');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const app = express();
app.use(express.json());
app.use('/', authRoutes);
app.use('/', productRoutes);
app.use('/', cartRoutes);
app.use('/', orderRoutes);
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('mongodb connect ho gya'))
.catch((err) => console.log('connector error:',err.message));
app.get('/users', async(req, res) => {
    const allusers = await User.find();
    res.json(allusers);
});
app.delete('/users/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({
        message: 'user delete ho gya h'
    });
});
app.put('/users/:id', async (req, res) => {
    const updateduser = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json({
        message: 'user update ho gya hai',
        data: updateduser
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('server chal rha hai : port ' + PORT);
});