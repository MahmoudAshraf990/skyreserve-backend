CREATE TABLE flights (
	id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

	flight_number VARCHAR(10) NOT NULL,

	origin VARCHAR(3) NOT NULL,
	destination VARCHAR(3) NOT NULL,

	departure_date DATE NOT NULL,

	price_eur NUMERIC(10, 2) NOT NULL
		CHECK(price_eur >= 0),

	available_seats INTEGER NOT NULL
		CHECK(available_seats >= 0),

	CONSTRAINT different_airports
        CHECK (origin <> destination)

);

