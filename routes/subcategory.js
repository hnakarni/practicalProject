const express = require('express');

const route = express.Router();

const subCtl = require('../controllers/subcategoryCtl');

route.get("/add_subcategory", subCtl.addSubcategory);
route.post("/insertSubcategoryData", subCtl.insertSubcategoryData);

route.get("/view_subcategory", subCtl.viewSubcategory);

module.exports = route;