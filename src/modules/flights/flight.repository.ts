import { Flight, FlightSearchFilters } from "./flight.types";

const flights: Flight[] = [
	{
		id: "1",
		flightNumber: "SR101",
		origin: "CAI",
		destination: "MUC",
		departureDate: "2027-01-10",
		priceEUR: 199,
		availableSeats: 20
	},
	{
		id: "2",
		flightNumber: "SR102",
		origin: "CAI",
		destination: "BER",
		departureDate: "2027-01-10",
		priceEUR: 150,
		availableSeats: 15
	},
	{
		id: "3",
		flightNumber: "SR103",
		origin: "CAI",
		destination: "MUC",
		departureDate: "2027-01-11",
		priceEUR: 220,
		availableSeats: 30
	}
]

export const flightRepository = {
	findAll(): Flight[] {
		return flights;
	},

	findMany(filters: FlightSearchFilters): Flight[] {
		return flights.filter((flight) => {
			return (
				(!filters.origin || flight.origin === filters.origin)
				&&
				(!filters.destination || flight.destination === filters.destination)
				&&
				(!filters.departureDate || flight.departureDate === filters.departureDate)
			)
		})
	}

}