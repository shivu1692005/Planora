import mongoose from "mongoose";

const citiesSchema = mongoose.Schema({
    name:{type:String,required:true},
    state_id:{type:mongoose.Schema.Types.ObjectId,ref: "cities",required:true},
});

const citiesModel = mongoose.model('cities',citiesSchema,'cities');

export default citiesModel;