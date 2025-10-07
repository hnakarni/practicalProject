const express = require('express');

const route = express.Router();

const categoryCtl = require('../controllers/CategoryCtl');

const categoryModel = require('../models/Category');

route.get("/addCategory",categoryCtl.addCategory);

route.post("/insertCategoryData", categoryModel.uploadCategoryImage, categoryCtl.insertCategoryData);

route.get("/view_category", categoryCtl.viewCategory);

route.get("/deleteCategory/:id", categoryCtl.deleteCategory);
module.exports = route;