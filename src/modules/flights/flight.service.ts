import { FlightSearchFilters, Flight } from "./flight.types";
import { flightRepository } from "./flight.repository";


export const flightService = {

	searchFlights(filters: FlightSearchFilters): Promise<Flight[]> {
		const normalizedFilters = {
			...filters,
			origin: filters.origin?.toUpperCase(),
			destination: filters.destination?.toUpperCase()
		}
		return flightRepository.findMany(normalizedFilters);
	}
}

