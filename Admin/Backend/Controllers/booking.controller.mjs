import Booking from "../Models/booking.model.mjs";
import Event from '../Models/event.model.mjs';

export const fetchAll = async (req,res) => {
    try {
        const Bookings = await Booking.find()
                                .populate("user_id","uname")
        const eventData = await Event.find()

        if(Bookings || eventData){
            return res.status(200).json({
                success:true,
                Bookings: Bookings || [],
                eventData:eventData || [],
                message:'Booking Fetch Successful',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Fetch Bookings',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Fetching Bookings',
            error:error.message,
        });
    }
}

export const getBookingAnalyticsData = async (req, res) => {
  try {
    const bookingData = await Booking.aggregate([
      {
        $group: {
          _id: null,
          total_rev: { $sum: "$total_amount" },
        },
      },
      {
        $project: {
          _id: 0,
          total_rev: 1,
        },
      },
    ]);

    if (bookingData) {
      return res.status(200).json({
        success: true,
        message: "Booking Analytics Found Successfully",
        bookingData,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Booking Analytics Not Found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error while Fetching Booking Analytics Data",
      error: error.message,
    });
  }
};
