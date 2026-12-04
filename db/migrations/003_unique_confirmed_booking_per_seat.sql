CREATE UNIQUE INDEX unique_confirmed_booking_per_sear
ON bookings (flight_id, seat_number)
WHERE status = 'CONFIRMED';