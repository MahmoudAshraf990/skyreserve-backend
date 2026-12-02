import Router from 'express';
import { searchFlights } from './flight.controller';

const flightRouter = Router();


flightRouter.get('/', searchFlights);

export { flightRouter }