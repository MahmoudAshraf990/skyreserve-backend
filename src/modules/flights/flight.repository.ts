import { pool } from "../../db/pools"
import { Flight, FlightSearchFilters } from "./flight.types";


//Shape of the raw PostgreSQL query result (separate db model and app model)
type FlightRow = {
	id: string,
	flightNumber: string,
	origin: string,
	destination: string,
	departureDate: string,
	priceEUR: string,
	availableSeats: number
}

export const flightRepository = {

	async findMany(filters: FlightSearchFilters): Promise<Flight[]> {

		// use paramterized query 
		const sql = `
		SELECT
			id,
			flight_number AS "flightNumber",
			origin,
			destination,
			departure_date AS "departureDate",
			price_eur AS "priceEUR",
			available_seats AS "availableSeats"
		FROM flights
		WHERE($1::text IS NULL OR origin = $1)
			AND($2::text IS NULL OR destination = $2)
			AND($3::date IS NULL OR departure_date = $3)
		ORDER BY departure_date, flight_number
		`

		const values = [
			filters.origin ?? null,
			filters.destination ?? null,
			filters.departureDate ?? null
		]

		const result = await pool.query<FlightRow>(
			sql,
			values
		);

		return result.rows.map((row) => ({
			...row,
			priceEUR: Number(row.priceEUR)
		}));

	}

}