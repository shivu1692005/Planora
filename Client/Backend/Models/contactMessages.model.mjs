import mongoose from "mongoose";

const contactMessagesSchema = mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    subject:{type:String,required:true},
    message:{type:String,required:true},
},{timestamps:true});

const contactMessagesModel = mongoose.model('contactMessages',contactMessagesSchema,'contactMessages');

export default contactMessagesModel;