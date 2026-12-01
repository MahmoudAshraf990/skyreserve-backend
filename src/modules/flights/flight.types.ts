export interface Flight {
	id: string,
	flightNumber: string,
	origin: string,
	destination: string,
	departureDate: string,
	priceEUR: number;
	availableSeats: number;
}

export interface FlightSearchFilters {
	origin?: string,
	destination?: string,
	departureDate?: string
}