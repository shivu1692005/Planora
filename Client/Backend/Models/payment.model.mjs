import mongoose from "mongoose";

const paymentSchema = mongoose.Schema({
    booking_id: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "booking", 
        required: true,
        index: true // 🚀 Optimized for faster lookup when checking user tickets
    },
    payment_method: {
        type: String, 
        required: true,
        enum: ['upi', 'bank', 'card'], // ✅ Restricts data to your frontend options
        lowercase: true
    },
    amount: {
        type: Number, 
        required: true,
        min: [0, 'Amount cannot be negative']
    },
    currency: {
        type: String,
        default: 'INR'
    },
    transaction_id: {
        type: String, 
        unique: true, 
        // 💎 Enhanced prefix: EVF (EvenueFy) + Timestamp + Random String
        default: () => 'EVF-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'completed' // Mocking success for now
    },
    payment_date: {
        type: Date, 
        default: Date.now
    },
}, { 
    timestamps: true // Automatically adds createdAt and updatedAt
});

// Create the model
// Arguments: 'ModelName', schema, 'CollectionName'
const paymentModel = mongoose.model('payment', paymentSchema, 'payment');

export default paymentModel;