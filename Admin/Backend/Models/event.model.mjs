import mongoose from "mongoose";

const eventSchema = mongoose.Schema({
    organizer_id:{type:mongoose.Schema.Types.ObjectId,ref: "organizer",required:true},
    title:{type:String,required:true},
    description:{type:String,required:true},
    category_id:{type:mongoose.Schema.Types.ObjectId,ref: "categories",required:true},
    venue:{type:String,required:true},
    state_id:{type:mongoose.Schema.Types.ObjectId,ref: "states",required:true},
    city_id:{type:mongoose.Schema.Types.ObjectId,ref: "cities",required:true},
    booking_start_date:{type:Date,required:true},
    booking_end_date:{type:Date,required:true},
    event_start_date:{type:Date,required:true},
    event_end_date:{type:Date,required:true},
    total_tickets:{type:Number,required:true},
    available_tickets:{type:Number,required:true},
    price:{type:Number,required:true},
    status:{type:String,required:true,enum: ["draft", "upcoming", "ongoing", "completed", "cancelled"] }, //draft,published,upcoming,ongoing,completed,cancelled
    previous_event_photos: [
        { type: String } // will store file paths or URLs
    ],
},{timestamps:true});

const eventModel = mongoose.model('event',eventSchema,'event');

export default eventModel;