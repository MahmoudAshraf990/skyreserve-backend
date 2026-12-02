import { z } from 'zod'

export const flightSearchSchema = z.object({
	origin: z.string().regex(/^[A-Za-z]{3}$/).optional(),
	destination: z.string().regex(/^[A-Za-z]{3}$/).optional(),
	departureDate: z.iso.date().optional(),

})
