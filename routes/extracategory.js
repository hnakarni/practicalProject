const express = require('express');

const route = express.Router();

const extraCategory = require('../controllers/ExtracategoryCtl');

route.get("/add_extracategory", extraCategory.add_extracategory);

route.post("/insertExtracategoryData", extraCategory.insertExtracategoryData);

route.get("/view_extracategory", extraCategory.view_extracategory);

module.exports = route;