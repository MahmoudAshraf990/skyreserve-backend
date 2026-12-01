import Router from 'express';

const flightRouter = Router();


flightRouter.get('/', (req, res) => {
	res.json({
		message: "List of Flights"
	})
});

export { flightRouter }