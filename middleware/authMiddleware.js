const jwt = require('jsonwebtoken');
const User = require('../models/User');
function checkToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if(!authHeader) {
        return res.status(401).json({
            message : 'token nhi mila hai'
        });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    }
    catch(err) {
        return res.status(401).json({
            message : 'token galat hai'
        })
    }
}
async function isAdmin(req, res, next) {
    try{
        const user = await User.findById(req.userId);
        console.log('role check:', user? user.email : null, user? user.role : null);
        if(!user || user.role !== 'admin'){
            return res.status(403).json({
                message : 'sirf admin ye kaam kr skta hai'
            });
        }
        next();
    }
    catch(err) {
        console.log(err.message);
        res.status(500).json({
            message : 'server me kuchh gadbad hai'
        });
    }
}
module.exports = { checkToken, isAdmin };