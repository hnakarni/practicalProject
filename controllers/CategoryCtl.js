const CategoryModel = require('../models/Category');

module.exports.addCategory = async (req,res) =>{
    return res.render('add_category');
}


module.exports.insertCategoryData = async (req,res) =>{
    try{
        console.log(req.body);
        console.log(req.file);
        var image = '';
        if(req.file){
            image = CategoryModel.adPath+"/"+req.file.filename;
        }
        req.body.avatar = image;
        let categoryAdd = await CategoryModel.create(req.body);
        if(categoryAdd){
            req.flash('success',"Category Record inserted Successfully");
            return res.redirect('back');
        }
        else{
            req.flash('error',"Category Record not found");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.render('back');
    }
}


module.exports.viewCategory = async (req,res) =>{
    try{
        let categoryData= await CategoryModel.find({});
        return res.render("view_category",{
            categoryData:categoryData
        });
    }
    catch(err){
        console.log(err);
        return res.redirect('/category/view_category');
    }
}


module.exports.deleteCategory = async (req,res) =>{
    try{
        let deleteCategory = await CategoryModel.findByIdAndDelete(req.params.id);
        if(deleteCategory){
            req.flash('success',"Category Record deleted Successfully");
            return res.redirect('back');
        } 
        else{
            req.flash("error", "Category Not Deleted");
            return res.redirect('back');
        }
    }
    catch(err){
        console.log(err);
        return res.redirect('back');;
    }
}