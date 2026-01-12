import mongoose from "mongoose";

const organizerSchema = mongoose.Schema({
    user_id:{type:mongoose.Schema.Types.ObjectId,ref: "user",required:true,unique:true},
    company_name:{type:String,required:true},
    bussiness_email:{type:String,required:true,unique:true},
    gst_number:{type:String,default:'None'},
    address:{type:String,default:'None'},
},{timestamps:true});

const organizerModel = mongoose.model('organizer',organizerSchema,'organizer');

export default organizerModel;