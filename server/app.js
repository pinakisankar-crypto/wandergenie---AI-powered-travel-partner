import express from 'express';
import userRouter from "./router/user.router.js";
import cors from "cors";
import itineraryRouter from "./router/itinerary.router.js";

const app = express();

app.use(cors())
app.use(express.json())
app.use('/api/auth', userRouter)
app.use('/api/itinerary', itineraryRouter);

app.get('/api/test', (req, res) => {
    res.status(200).send({status: 'success', message: 'welcome to wandergenie!!'});
})

export default app;