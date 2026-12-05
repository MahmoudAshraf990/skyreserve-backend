import { pool } from '../../db/pools'

import { Booking, CreateBookingInput } from './booking.types'


export const bookingRepository = {

	async isSeatBooked(flightId: string, seatNumber: string): Promise<boolean> {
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

	async create(input: CreateBookingInput): Promise<Booking | null> {

		const client = await pool.connect(); // borrow one client from our pool

		try {
			// start transaction 
			await client.query("BEGIN");

			// Insert booking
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
			const result = await client.query<Booking>(sql, [
				input.flightId,
				input.seatNumber,
				input.passengerName
			]);

			const booking = result.rows[0];
			if (!booking) {
				throw Error("Booking insert returned no row")
			}

			// decrease available rows
			const updateResult = await client.query(
				`UPDATE flights
				SET available_seats = available_seats -1
				WHERE id = $1
					AND available_seats > 0
				RETURNING id`,
				[input.flightId]
			);

			// No seats left! Undo the booking
			if (updateResult.rowCount !== 1) {
				await client.query("ROLLBACK");
				return null;
			}

			// all success
			await client.query("COMMIT");

			return booking;

		} catch (error) {
			// if sth failed undo changes
			await client.query("ROLLBACK");
			throw error;
		} finally {
			//return connection to the pool
			client.release();
		}

	}

}