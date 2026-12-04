import { Booking, CreateBookingInput } from "./booking.types";
import { bookingRepository } from "./booking.repository";



export const bookingService = {

	async createBooking(input: CreateBookingInput): Promise<Booking | null> {
		if (await bookingRepository.isSeatBooked(input.flightId, input.seatNumber))
			return null;

		try {
			return await bookingRepository.create(input);
		} catch (error) {
			if (typeof error === "object" && error !== null && "code" in error && "constraint" in error) {
				if (error.code === '23505' && error.constraint === 'unique_confirmed_booking_per_sear')
					return null;
			}

			throw error;
		}

	}


}