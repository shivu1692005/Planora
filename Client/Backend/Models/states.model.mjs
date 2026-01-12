import mongoose from "mongoose";

const statesSchema = mongoose.Schema({
    name:{type:String,required:true},
});

const statesModel = mongoose.model('states',statesSchema,'states');

export default statesModel;