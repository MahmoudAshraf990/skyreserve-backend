import { Request, Response } from 'express'
import { flightService } from './flight.service'
import { flightSearchSchema } from './flight.schema';

export function searchFlights(req: Request, res: Response): void {

	const result = flightSearchSchema.safeParse(req.query);

	if (!result.success) {
		res.status(400).json({
			error: "Invalid Search Parameters",
			details: result.error.message
		})
		return;
	}

	const flights = flightService.searchFlights(result.data);

	res.status(200).json({
		data: flights
	})

}
