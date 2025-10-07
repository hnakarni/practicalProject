const mongoose = require('mongoose');

const multer = require('multer');

const path = require('path');

const imagePath = '/uploads/productImages';

const ProductSchema = mongoose.Schema({
    ProductCategoryId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true
    },
    ProductSubcategoryId: {
        type : mongoose.Schema.Types.ObjectId,
        ref :"Subcategory",
        required : true
    },
    ProductExtraId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Extracategory",
        required : true
    },
    title : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    old_price : {
        type : Number,
        required : true
    },
    stock: {
        type: Number,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    productImage : {
        type :String,
        required : true
    }
})

const productStorage = multer.diskStorage({
    destination : (req,file,cb)=>{
        cb(null, path.join(__dirname,'..',imagePath));
    },
    filename : (req,file,cb) =>{
        cb(null, file.fieldname+"-"+Date.now())
    }
})

ProductSchema.statics.uploadProductImage = multer({storage:productStorage}).single('productImage');
ProductSchema.statics.adPath = imagePath;

const Product = mongoose.model('Product',ProductSchema);

module.exports = Product;