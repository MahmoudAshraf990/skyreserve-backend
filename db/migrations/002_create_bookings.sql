CREATE TABLE bookings (
	id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

	-- Foreign key
	flight_id UUID NOT NULL REFERENCES flights(id),

	seat_number VARCHAR(4) NOT NULL,
	passenger_name VARCHAR(100) NOT NULL,

	status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMED'
		CHECK (status IN ('CONFIRMED', 'CANCELLED')),

	created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);