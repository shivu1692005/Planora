import mongoose from "mongoose";

const siteSettingsSchema = mongoose.Schema({
    maintenanceMode:{type:Boolean,required:true,default:false},
},{timestamps:true});

const siteSettingsModel = mongoose.model('siteSettings',siteSettingsSchema,'siteSettings');

export default siteSettingsModel;