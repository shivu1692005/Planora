import mongoose from "mongoose";

const bookingSchema = mongoose.Schema({
    user_id:{type:mongoose.Schema.Types.ObjectId,ref: "user",required:true},
    event_id:{type:mongoose.Schema.Types.ObjectId,ref: "event",required:true},
    quantity:{type:Number,required:true},
    total_amount:{type:Number,required:true},
    order_date: {type:Date,default:Date.now},
},{timestamps:true});

const bookingModel = mongoose.model('booking',bookingSchema,'booking');

export default bookingModel;