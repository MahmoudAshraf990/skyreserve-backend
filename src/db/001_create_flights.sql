CREATE TABLE flights (
	id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

	flight_number VARCHAR(10) NOT NULL,

	origin VARCHAR(3) NOT NULL,
	destination VARCHAR(3) NOT NULL,

	departure_date DATE NOT NULL,

	price_eur NUMERIC(10, 2) NOT NULL,

	available_seats INTEGER NOT NULL

);

