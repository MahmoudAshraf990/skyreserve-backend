import { Router } from "express";
import { createBooking } from "./booking.controller";

const bookingRouter = Router();

bookingRouter.post("/", createBooking);

export { bookingRouter }
