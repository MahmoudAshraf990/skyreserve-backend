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
	}


}