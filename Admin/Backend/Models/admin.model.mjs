import mongoose from "mongoose";

const adminSchema = mongoose.Schema({
    name:{type:String,required:true},
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    phone:{type:String,required:true},
    city:{type:String,required:true},
    department:{type:String,required:true},
    joinedDate:{type:String,required:true},
    totalActions:{type:Number,default:0},
    activeHours:{type:String,required:true},
},{timestamps:true});

const adminModel = mongoose.model('admin',adminSchema,'admin');

export default adminModel;