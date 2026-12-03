import { pool } from './pools'

async function main() {

	try {
		const res = await pool.query(
			"SELECT * FROM flights"
		);

		console.log(res.rows)
	}

	finally {
		await pool.end();
	}

}

main().catch(err => {
	console.log(err);
})
