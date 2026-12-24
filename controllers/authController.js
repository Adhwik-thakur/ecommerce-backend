const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
async function signup(req, res) {
    const {name, email, password} = req.body;
    if(!email || !password || !name){
        return res.status(400).json({
            message : 'name email aur password teeno jaruri h'
        });
    }
    try{
        const existingUser = await User.findOne({email : email});
        if(existingUser) {
            return res.status(400).json({
                message : 'ye email phle se registered hai'
            });
        }
        const hashedpassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name : name,
            email : email,
            password : hashedpassword
        });
        res.json({
            message : 'user database me save ho gya h',
            data : newUser
        });
    }
    catch(err) {
        console.log(err.message);
        res.status(500).json({
            message : 'server me kuchh gadbd hui hai'
        });
    }
}
async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            message: 'email aur password likhna jruri h'
        });
    }
    try {
        const foundUser = await User.findOne({ email: email });
        if (!foundUser) {
            return res.status(400).json({ message: 'galat email ya password' });
        }
        const isMatch = await bcrypt.compare(password, foundUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'galat email ya password' });
        }
        const token = jwt.sign({ id: foundUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({
            message: 'login ho gya h',
            token: token
        });
    } catch (err) {
        console.log(err.message);
        res.status(500).json({ message: 'server me kuchh gadbad hai' });
    }
}
async function getProfile(req, res){
    try{
        const me = await User.findById(req.userId).select('-password');
        res.json(me);
    }
    catch(err) {
        console.log(err.message);
        res.status(500).json({
            message : 'server me kuchh gadbad hai'
        });
    }
}
module.exports = { signup, login, getProfile };