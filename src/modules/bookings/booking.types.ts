export interface CreateBookingInput {
	flightId: string,
	seatNumber: string,
	passengerName: string
}


export interface Booking extends CreateBookingInput {
	id: string,
	status: 'Confirmed' | 'Cancelled'
}


