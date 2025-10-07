const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

module.exports.addSubcategory = async (req,res) =>{
    try{
        let allCategory = await Category.find({});

        return res.render("add_subcategory",{
            allCategory:allCategory
        });
    }
    catch(err){
        console.log(err);
        return res.status(400).json({msg:"Something wrong",error: err})
    }
}


module.exports.insertSubcategoryData = async (req,res) =>{
    try{
        // console.log(req.body);
        let subAddData = await Subcategory.create(req.body);
        if(subAddData){

            req.flash('success',"Subcategory Record inserted successfully");
            return res.redirect('back');
        }
        else{
            req.flash('error',"Subcategory Record not inserted");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}


module.exports.viewSubcategory = async (req,res) =>{
    try{
        // let subcategoryData = await Subcategory.find({});
        let subcategoryData = await Subcategory.find().populate('categoryId').exec();
        console.log(subcategoryData)
        return res.render('view_subcategory',{
            subcategoryData
        });
    }
    catch(err){
        console.log(err);
        return res.redirect('back');
    }
}