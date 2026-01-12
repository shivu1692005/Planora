import mongoose from "mongoose";

const organizerPaymentSchema = mongoose.Schema({
    organizer_id:{type:mongoose.Schema.Types.ObjectId,ref: "organizer",required:true},
    event_id:{type:mongoose.Schema.Types.ObjectId,ref: "event",required:true},
    ticketsSold:{type:Number,required:true},
    paid_amount:{type:Number,required:true},
    commission_amount:{type:Number,required:true},
    total_amount:{type:Number,required:true},
},{timestamps:true});

const organizerPaymentModel = mongoose.model('organizerPayment',organizerPaymentSchema,'organizerPayment');

export default organizerPaymentModel;