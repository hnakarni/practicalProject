let Category = require('../models/Category');
let Subcategory = require('../models/Subcategory');
let Extracategory = require('../models/Extracategory');
let Product = require('../models/Product');

module.exports.addProducts = async (req,res) =>{
    try{
        let CategoryData = await Category.find({});
        let SubcategoryData = await Subcategory.find({});
        let ExtracategoryData = await Extracategory.find({});
        return res.render('add_products',{
            CategoryData,
            SubcategoryData,
            ExtracategoryData
        });
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.insertProductData = async (req,res) =>{
    try{
        console.log(req.body);
        console.log(req.file);
        var image = '';
        if(req.file){
            image = Product.adPath+"/"+req.file.filename;
        }
        req.body.productImage = image;
        let productData = await Product.create(req.body);
        if(productData){
            req.flash('success',"Product Detailed Added Successfully");
            return res.redirect('back');
        }
        else{
            req.flash('error',"Product not Added");
            return res.redirect("back");
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.view_product = async (req,res) =>{
    try{
        let productData = await Product.find().populate('ProductCategoryId').populate("ProductSubcategoryId").populate('ProductExtraId').exec();
        return res.render('view_products',{
            productData
        });
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}