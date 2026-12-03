import { pool } from '../../db/pools'

import { Booking, CreateBookingInput } from './booking.types'


export const bookingRepository = {

	async isSeatBooked(flightId: string, seatNumber: string): Promise<Boolean> {
		// check weather a seat is booked or not! 
		const sql = `
		SELECT 1
		FROM bookings
		WHERE flight_id = $1
			AND seat_number = $2
			AND status = 'CONFIRMED'
		LIMIT 1
		`
		const result = await pool.query(sql, [flightId, seatNumber]);

		return result.rows.length > 0
	},

	async create(input: CreateBookingInput): Promise<Booking> {

		const sql = `
		INSERT INTO bookings(
			flight_id,
			seat_number,
			passenger_name
		)
		VALUES ($1, $2, $3)
		RETURNING
			id,
			flight_id AS "flightId",
			seat_number AS "seatNumber",
			passenger_name AS "passengerName",
			status
		`
		const result = await pool.query(sql, [
			input.flightId,
			input.seatNumber,
			input.passengerName
		])

		const booking = result.rows[0];

		if (!booking) {
			throw new Error("Inserting booking returned no rows")
		}

		return booking;

	}


}