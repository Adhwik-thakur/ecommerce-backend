const Product = require('../models/Product');
async function createProduct(req, res) {
    const { name, price, description, stock } = req.body ;
    if(!name || !price) {
        return res.status(400).json({
            message : ' name and price jaruri hai'
        });
    }
    try{
        const newProduct = await Product.create({name, price, description, stock});
        res.json({
            message : 'product bn gya hai',
            data : newProduct
        });
    }
    catch(err) {
        console.log(err.message);
        res.status(500).json({
            message : 'server me kuchh gadbad hui hai'
        });
    }
}
async function getProducts(req, res) {
    try{
        const products = await Product.find();
        res.json(products);
    }
     catch(err) {
         console.log(err.message);
         res.status(500).json({
             message : 'server me kuchh gadbad hui hai'
        });
    }
}
async function deleteProduct(req, res) {
    try{
        const products = await Product.findByIdAndDelete(req.params.id);
        res.json(products);
    }
    catch(err) {
        console.log(err.message);
        res.status(500).json({
            message : 'server me kuchh gadbad hai'
        });
    }
}
module.exports = { createProduct, getProducts, deleteProduct };