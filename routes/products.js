const express = require('express');


const route = express.Router();

const productController = require('../controllers/ProductCtl');

const ProductModel = require('../models/Product');

route.get("/add_product",productController.addProducts);

route.post("/insertProductData", ProductModel.uploadProductImage, productController.insertProductData);

route.get("/view_product", productController.view_product);


module.exports = route;