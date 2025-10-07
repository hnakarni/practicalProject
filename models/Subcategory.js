const mongoose = require('mongoose');

const SubcategorySchema = mongoose.Schema({
    categoryId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true
    },
    subcategory_name : {
        type :String,
        required : true
    }
})

const Subcategory = mongoose.model('Subcategory',SubcategorySchema);

module.exports = Subcategory;