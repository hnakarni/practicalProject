const mongoose = require('mongoose');

const ExtracategorySchema = mongoose.Schema({
    extraCategoryId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true
    },
    extraSubcategoryId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Subcategory",
        required : true
    },
    extracategory_name : {
        type :String,
        required : true
    }
})

const Extracategory = mongoose.model('Extracategory',ExtracategorySchema);

module.exports = Extracategory;