const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');
const Extracategory = require('../models/Extracategory');

module.exports.add_extracategory = async (req,res) =>{
    try {
        let allCategory = await Category.find({});
        let allSubcategory = await Subcategory.find({});
        return res.render('add_extracategory',{
            allCategory, allSubcategory
        });
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.insertExtracategoryData = async (req,res) =>{
    try{
        console.log(req.body);
        let addExtraData = await Extracategory.create(req.body);
        if(addExtraData){
            req.flash("success","Add Extra category record Successfully");
            return res.redirect('back');
        }
        else{
            req.flash("error", "Extra Category Record is not inserted");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.view_extracategory = async (req,res) =>{
    try{
        let allExtracategory = await Extracategory.find().populate("extraCategoryId").populate('extraSubcategoryId').exec();
        console.log(allExtracategory);
        return res.render('view_extracategory',{
            allExtracategory
        })
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}