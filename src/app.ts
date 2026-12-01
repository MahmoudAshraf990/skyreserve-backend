import express from "express";
import { flightRouter } from "./modules/flights/flight.routes";

const app = express();;


app.get("/health", (req, res) => {
	res.status(200).json({
		status: "ok"
	})
})

app.use('/flights', flightRouter)

export default app;