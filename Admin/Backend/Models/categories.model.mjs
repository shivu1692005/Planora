import mongoose from "mongoose";

const categoriesSchema = mongoose.Schema({
    name:{type:String,required:true,unique:true},
});

const categoriesModel = mongoose.model('categories',categoriesSchema,'categories');

export default categoriesModel;