import organizerPayment from "../Models/organizerPayment.model.mjs";

export const addorganizerPayment = async (req,res) => {
    try {
        const {organizer_id,event_id,ticketsSold,paid_amount,commission_amount,total_amount} = req.body;

        const neworganizerPayment = new organizerPayment({organizer_id,event_id,ticketsSold,paid_amount,commission_amount,total_amount});
        const result = await neworganizerPayment.save();
        if(result){
            return res.status(201).json({
                success:true,
                message:'Payment Successful to Organizer',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Pay to Organizer',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Paying to organizer',
            error:error.message,
        });
    }
}

export const fetchAllorganizerPayment = async (req,res) => {
    try {
        const organizerPaymentData = await organizerPayment.find()

        if(organizerPaymentData){
            const paidEvents = organizerPaymentData.map((payment)=>payment.event_id);
            return res.status(200).json({
                success:true,
                organizerPayment:organizerPaymentData, 
                paidEvents:paidEvents, 
                message:'Paid Events Fetch Successful',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Fetch Paid Events',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Fetching Paid Events Data',
            error:error.message,
        });
    }
}