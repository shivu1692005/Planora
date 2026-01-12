import fs from 'fs';
import Event from '../Models/event.model.mjs'
import Organizer from '../Models/organizer.model.mjs';
import path from 'path';

export const addEvent = async (req,res) => {
    try {
        const {user_id} = req.user;
        const organizer = await Organizer.findOne({user_id});
        const {title,description,category_id,venue,state_id,city_id,booking_start_date,booking_end_date,event_start_date,event_end_date,total_tickets,available_tickets,price,status} = req.body;
        const previous_event_photos = req.files.map(file => file.path);
        const newEvent = new Event({organizer_id:organizer._id,title,description,category_id,venue,state_id,city_id,booking_start_date,booking_end_date,event_start_date,event_end_date,total_tickets,available_tickets,price,status,previous_event_photos});
        const SavedEvent = await newEvent.save();
        if(SavedEvent){
            return res.status(201).json({
                success:true,
                message:'Event Added Successfully'
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Falied to Add Event'
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Adding Event',
            error:error.message,
        });
    }
}

export const updateEvent = async (req,res) => {
    try {
        const event_id = req.params.id;
        const {title,description,category_id,venue,state_id,city_id,booking_start_date,booking_end_date,event_start_date,event_end_date,total_tickets,available_tickets,price,status,oldImages} = req.body;

        //Deleting Old Images
        if(oldImages && oldImages.length > 0){
            oldImages.split(',').forEach(async (image)=>{
                const imagePath = path.join(process.cwd(), image);
                if(fs.existsSync(imagePath)){
                    try {
                        await fs.promises.unlink(imagePath);
                    } catch (err) {
                        console.error(`Error deleting ${imagePath}:`, err);
                    }
                }
            });
        }
        const previous_event_photos = req.files.map(file => file.path);
        console.log(event_id);
        const updatedEvent = await Event.findByIdAndUpdate({_id:event_id},{title,description,category_id,venue,state_id,city_id,booking_start_date,booking_end_date,event_start_date,event_end_date,total_tickets,available_tickets,price,status,previous_event_photos},{new:true});
        if(updatedEvent){
            return res.status(201).json({
                success:true,
                message:'Event Updated Successfully'
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Falied to Update Event'
            });
        }
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success:false,
            message:'Error While Updating Event',
            error:error.message,
        });
    }
}

export const getEventData = async (req,res) => {
    try {
        const event = await Event.find()
                                 .populate("organizer_id","company_name")
                                 .populate("category_id","name")
                                 .populate("state_id","name")
                                 .populate("city_id","name");
        if(event){
            return res.status(200).json({
                success:true,
                message:'Event Found Successfully',
                event:event,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Event Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching event Data',
            error:error.message,
        });
    }
}

export const getEventDataByOrganizer = async (req,res) => {
    try {
        const {user_id} = req.user;
        const organizer = await Organizer.findOne({user_id});
        const event = await Event.find({organizer_id:organizer._id})
                                 .populate("organizer_id","company_name")
                                 .populate("category_id","name")
                                 .populate("state_id","name")
                                 .populate("city_id","name");
        if(event){
            return res.status(200).json({
                success:true,
                message:'Event Found Successfully',
                event:event,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Event Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching event Data',
            error:error.message,
        });
    }
}

export const getEventDataById = async (req,res) => {
    try {
        const event_id = req.params.id;
        const event = await Event.find({_id:event_id})
                                 .populate("organizer_id","company_name")
                                 .populate("category_id","name")
                                 .populate("state_id","name")
                                 .populate("city_id","name");
        if(event){
            return res.status(200).json({
                success:true,
                message:'Event Found Successfully',
                event:event,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Event Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching event Data',
            error:error.message,
        });
    }
}

export const getEventDataByStatus = async (req,res) => {
    try {
        const status = req.params.status;
        const event = await Event.find({status})
                                 .populate("organizer_id","company_name")
                                 .populate("category_id","name")
                                 .populate("state_id","name")
                                 .populate("city_id","name");
        if(event){
            return res.status(200).json({
                success:true,
                message:'Event Found Successfully',
                event:event,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Event Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching event Data',
            error:error.message,
        });
    }
}

export const manageAvailableTickets = async (event_id,quantity) => {
    try {
        const eventData = await Event.findOne({_id:event_id});
        const updatedEvent = await Event.findByIdAndUpdate({_id:event_id},{available_tickets:eventData.available_tickets-quantity},{new:true})
    } catch (error) {
        console.log("Error While Upddating Event Available_Tickets : " + error.message);
    }
}

export const countEventsStatusByOrganizer = async (req, res) => {
    try {
        const { user_id } = req.user;

        const organizer = await Organizer.findOne({ user_id });
        if (!organizer) {
            return res.status(404).json({
                success: false,
                message: "Organizer not found",
            });
        }

        const result = await Event.aggregate([
            {
                $match: { organizer_id: organizer._id }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        if (result.length > 0) {
            return res.status(200).json({
                success: true,
                message: "Event count found successfully",
                eventCount: result,
            });
        } else {
            return res.status(200).json({
                success: true,
                message: "No events found for this organizer",
                eventCount: [],
            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while counting events",
            error: error.message,
        });
    }
};

export const cancelEvent = async (req, res) => {
    try {
        const event_id = req.params.event_id;
        const result = await Event.findByIdAndUpdate({ _id:event_id },{status:'cancelled'});

        if (result) {
            return res.status(200).json({
                success: true,
                message: "Event Canceled successfully",
            });
        } else {
            return res.status(400).json({
                success: true,
                message: "Failed to Cancel Event",
            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while Canceling the Event",
            error: error.message,
        });
    }
};

export const fetchRandomEventId = async (req, res) => {
    try {
        const {user_id} = req.user;
        const organizer = await Organizer.findOne({user_id});
        const result = await Event.findOne({ organizer_id:organizer._id,status:'upcoming' });

        if (result) {
            return res.status(200).json({
                success: true,
                message: "Random Event Id Fetch successfully",
                event_id:result._id
            });
        } else {
            return res.status(200).json({
                success: true,
                message: "Failed to Fetch Random Event Id",
            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while Fetching Random Event Id",
            error: error.message,
        });
    }
};