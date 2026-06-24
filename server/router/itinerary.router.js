import express from 'express';
import{generateItinerary} from "../controllers/itinerary.controller.js";
import protect from "../middleware/protectedRoute.js";

const itineraryRouter = express.Router();

itineraryRouter.post('/generate', protect, generateItinerary);

export default itineraryRouter;