import Payment from "../Models/payment.model.mjs";
import Booking from "../Models/booking.model.mjs"; // Ensure you import your booking model

export const addPayment = async (req, res) => {
    try {
        const { booking_id } = req.params;
        const { payment_method, amount } = req.body;

        // 1. Basic Validation
        if (!payment_method || !amount) {
            return res.status(400).json({
                success: false,
                message: 'Incomplete payment details provided.',
            });
        }

        // 2. Verify if the Booking exists
        const booking = await Booking.findById(booking_id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking reference not found. Payment aborted.',
            });
        }

        // 3. Generate a Unique Transaction ID for the user
        const transactionId = `EVF-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        // 4. Initialize and Save Payment Record
        const newPayment = new Payment({
            booking_id,
            payment_method,
            amount,
            transaction_id: transactionId,
            status: 'completed'
        });

        const result = await newPayment.save();

        if (result) {
            // 5. CRITICAL: Update the Booking status
            // This ensures the system recognizes the ticket as "Paid"
            await Booking.findByIdAndUpdate(booking_id, {
                payment_status: 'paid',
                status: 'confirmed'
            });

            return res.status(201).json({
                success: true,
                message: 'Payment Successful! ✨ Your tickets are now available on your profile.',
                transactionId: transactionId
            });
        } else {
            return res.status(400).json({
                success: false,
                message: 'Payment could not be processed at this time.',
            });
        }
    } catch (error) {
        console.error("Payment Controller Error:", error);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error while finalizing payment.',
            error: error.message,
        });
    }
}