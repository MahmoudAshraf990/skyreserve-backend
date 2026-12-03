import express from "express";
import { flightRouter } from "./modules/flights/flight.routes";
import { bookingRouter } from "./modules/bookings/booking.routes";

const app = express();;
app.use(express.json());

app.get("/health", (req, res) => {
	res.status(200).json({
		status: "ok"
	})
})

app.use('/flights', flightRouter)
app.use('/bookings', bookingRouter)

export default app;