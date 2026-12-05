const flightId = "3697ce33-c550-461c-81cc-354127c8cfb0"

const seatNumber = "42A";
const numberOfRequests = 20;


async function bookSeat(customerNumber: Number) {
	const response = await fetch(
		"http://localhost:3000/bookings",
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				flightId,
				seatNumber,
				passengerName: `customer ${customerNumber}`
			})
		}
	)
	return response.status;
}


async function main() {
	const requests = Array.from(
		{ length: numberOfRequests },
		(_, index) => bookSeat(index + 1)
	);

	const results = await Promise.all(requests);

	console.log("Total requests:", results.length);
	console.log("Successful bookings:", results.filter(
		status => status === 201
	).length);
	console.log("Conflicts:", results.filter(
		status => status === 409
	).length);
	console.log("All statuses:", results);
}

main().catch(console.error);
