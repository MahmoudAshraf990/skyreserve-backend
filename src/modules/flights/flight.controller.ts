import { Request, Response } from 'express'
import { flightService } from './flight.service'

export function searchFlights(req: Request, res: Response): void {

	const { origin, destination, departureDate } = req.query;

	const flights = flightService.searchFlights({
		origin: origin as string | undefined,
		destination: destination as string | undefined,
		departureDate: departureDate as string | undefined
	});

	res.status(200).json({
		data: flights
	})

}
