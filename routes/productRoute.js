const express = require('express');
const Product = require('../models/productModel')
const {getProducts, getProduct,createProduct,updateProduct,deleteProduct} = require('../controllers/productController')

const router = express.Router();

router.get('/', getProducts );

router.get('/:id', getProduct);


router.post('/', createProduct);

//update or edit data(product) in database 
//async is used to connect to the database
router.put('/:id', updateProduct );

//delete or remove a product in database

router.delete('/:id', deleteProduct);

module.exports = router;