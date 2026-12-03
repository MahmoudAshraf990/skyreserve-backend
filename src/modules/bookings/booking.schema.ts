import { z } from 'zod'

export const CreateBookingSchema = z.object({
	flightId: z.string().uuid(),
	seatNumber: z.string().regex(/^[1-9][0-9]?[A-F]$/),
	passengerName: z.string().trim().min(1).max(100)
});
