import Booking from "../Models/booking.model.mjs";
import Event from '../Models/event.model.mjs';
import User from '../Models/user.model.mjs';
import { manageAvailableTickets } from '../Controllers/event.controller.mjs';

export const addBooking = async (req,res) => {
    try {
        const event_id = req.params.event_id;
        const {user_id} = req.user;
        const user = await User.findById(user_id);
        const {quantity,total_amount} = req.body;

        if(user.isBlocked){
            return res.status(400).json({
                success:false,
                message:'Your account has been blocked. Please contact the administrator to have it unblocked before booking a ticket',
            });
        }
        const newBooking = new Booking({user_id,event_id,quantity,total_amount});
        const result = await newBooking.save();
        if(result){
            await manageAvailableTickets(event_id,quantity);
            return res.status(201).json({
                success:true,
                booking_id: result._id,
                message:'Your Booking Is Successful, You can View Your Tickets On Your Profile',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Book for User',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Booking For User',
            error:error.message,
        });
    }
}

export const fetchOneByUserID = async (req,res) => {
    try {
        const {user_id} = req.user;

        const Bookings = await Booking.find({user_id})
                                .populate("event_id","title event_start_date event_end_date");
        if(Bookings){
            return res.status(200).json({
                success:true,
                Bookings: Bookings,
                message:'Booking Fetch Successful By User Id',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Fetch Bookings By User Id',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Fetching Bookings By User Id',
            error:error.message,
        });
    }
}

export const fetchOneByEventID = async (req,res) => {
    try {
        const event_id = req.params.event_id;
        const Bookings = await Booking.find({event_id})
                                .populate("user_id","uname")
        const eventData = await Event.find({_id:event_id})

        if(Bookings || eventData){
            return res.status(200).json({
                success:true,
                Bookings: Bookings || [],
                eventData:eventData, 
                message:'Booking Fetch Successful By Event Id',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Fetch Bookings By Event Id',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Fetching Bookings Event Id',
            error:error.message,
        });
    }
}