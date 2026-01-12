import Event from '../Models/event.model.mjs'
import Organizer from '../Models/organizer.model.mjs';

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
                message:'event Found Successfully',
                event:event,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'event Not Found',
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

export const getEventAnalyticsData = async (req,res) => {
    try {
        const totalData = await Event.aggregate([
        {
            $group: {
            _id: null,        // group all documents together (no grouping by field)
            events: { $sum: 1 } // count total number of events
            }
        },
        {
            $project: {
            _id: 0,           // remove the _id field from the result
            events: 1         // include the total count
            }
        }
        ]);
        const yearlyData = await Event.aggregate([
        {
            // Group by the year of event_start_date
            $group: {
            _id: { $year: "$event_start_date" },
            events: { $sum: 1 } // count how many events per year
            }
        },
        {
            // Sort by year ascending
            $sort: { "_id": 1 }
        },
        {
            // Shape the output to match your desired structure
            $project: {
            _id: 0,
            year: { $toString: "$_id" },
            events: 1
            }
        }
        ]);
        const monthlyData = await Event.aggregate([
        {
            // Group by month of event_start_date
            $group: {
            _id: { $month: "$event_start_date" },
            events: { $sum: 1 } // count how many events per month
            }
        },
        {
            // Sort by month (1 = Jan, 12 = Dec)
            $sort: { "_id": 1 }
        },
        {
            // Convert month number to name
            $addFields: {
            month: {
                $arrayElemAt: [
                [
                    "",
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December"
                ],
                "$_id"
                ]
            }
            }
        },
        {
            // Shape the final output
            $project: {
            _id: 0,
            month: 1,
            events: 1
            }
        }
        ]);
        const categoryData = await Event.aggregate([
        {
            // Join events with categories collection
            $lookup: {
            from: "categories",               // name of the referenced collection
            localField: "category_id",        // field in event
            foreignField: "_id",              // field in categories collection
            as: "categoryInfo"                // output array field
            }
        },
        {
            // Unwind categoryInfo array to make it a single object
            $unwind: "$categoryInfo"
        },
        {
            // Group by category name
            $group: {
            _id: "$categoryInfo.name",       // assuming the categories collection has a 'name' field
            events: { $sum: 1 }              // count how many events in each category
            }
        },
        {
            // Sort alphabetically or by count
            $sort: { events: -1 }
        },
        {
            // Format output
            $project: {
            _id: 0,
            category: "$_id",
            events: 1
            }
        }
        ]);

        if(totalData && yearlyData && monthlyData && categoryData){
            return res.status(200).json({
                success:true,
                message:'Event Analytics Found Successfully',
                totalData:totalData,
                yearlyData:yearlyData,
                monthlyData:monthlyData,
                categoryData:categoryData,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Event Analytics Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching Event Analytics Data',
            error:error.message,
        });
    }
}

export const cancelEvent = async (req, res) => {
    try {
        const event_id = req.params.event_id;
        const result = await Event.findByIdAndUpdate({ _id:event_id },{status:'cancelled'});

        if (result) {
            return res.status(200).json({
                success: true,
                message: "Event Cancelled successfully",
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