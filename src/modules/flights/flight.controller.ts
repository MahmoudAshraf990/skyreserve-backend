import { Request, Response } from 'express'
import { flightService } from './flight.service'
import { flightSearchSchema } from './flight.schema';

export async function searchFlights(req: Request, res: Response): Promise<void> {

	const result = flightSearchSchema.safeParse(req.query);

	if (!result.success) {
		res.status(400).json({
			error: "Invalid Search Parameters",
			details: result.error.message
		})
		return;
	}

	const flights = await flightService.searchFlights(result.data);

	res.status(200).json({
		data: flights
	})

}
