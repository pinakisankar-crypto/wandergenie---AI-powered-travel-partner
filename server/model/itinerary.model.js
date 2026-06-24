import mongoose from 'mongoose';

const itinerarySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    destination: {
        type: String,
        required: [true, 'Destination is required']
    },
    days: {
        type: Number,
        required: [true, 'Number of days is required']
    },
    budget: {
        type: String,
        enum: ['Low', 'Medium', 'Luxury'],
        default: 'Medium'
    },
    members:{
        type: Number,
        required: [true, 'Members is required'],
        default: 1
    },
    planData: {
        type: Object,
        required: true
    }
}, { timestamps: true });

const Itinerary = mongoose.model('Itinerary', itinerarySchema);

export default Itinerary;