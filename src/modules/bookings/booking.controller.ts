import { bookingService } from "./booking.service";
import { Request, Response } from "express";
import { CreateBookingSchema } from "./booking.schema"

export async function createBooking(req: Request, res: Response): Promise<void> {

	const parsedInput = CreateBookingSchema.safeParse(req.query);

	if (!parsedInput.success) {
		res.status(400).json({
			error: "Invalid booking data",
			message: parsedInput.error.message
		});
		return;
	}

	const result = await bookingService.createBooking(parsedInput.data);

	if (!result) {
		res.status(409).json({
			message: "This seat number is already booked try another place!"
		});
		return;
	}

	res.status(201).json({
		data: result
	})

}
