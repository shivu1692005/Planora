import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    uname:{type:String,required:true,unique:true},
    email:{type:String,required:true,unique:true},
    gender:{type:String,default:'None'},
    city:{type:String,default:'None'},
    password:{type:String,required:true},
    profile_picture:{type:String,default:'images/user_profile_pic/UserProfile_Pic.png'},
    isOrganizer:{type:Boolean,default:false},
    isBlocked:{type:Boolean,default:false},
},{timestamps:true});

const userModel = mongoose.model('user',userSchema,'user');

export default userModel;