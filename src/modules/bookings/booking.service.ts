import { Booking, CreateBookingInput } from "./booking.types";
import { bookingRepository } from "./booking.repository";



export const bookingService = {

	async createBooking(input: CreateBookingInput): Promise<Booking | null> {
		if (await bookingRepository.isSeatBooked(input.flightId, input.seatNumber))
			return null;

		return bookingRepository.create(input);
	}


}