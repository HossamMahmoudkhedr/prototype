const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();

const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/lands', async (req, res) => {
	db.query('select * from lands', (err, result) => {
		if (err) {
			console.log('Database error: ', err);
			return res.status(500).json({ error: err, status: 500 });
		}

		return res.json({
			status: 'success',
			message: 'All lands have been loaded',
			data: result,
		});
	});
});

app.post('/api/add-land', (req, res) => {
	console.log(req.body);
	const { lat, lng, name, owner, block, size, crops } = req.body;

	db.query(
		`INSERT INTO lands (lat, lng, name, owner, block, size, crops) VALUES(?, ?, ?, ?, ?, ?, ?)`,
		[lat, lng, name, owner, block, size, crops],
		(err, result) => {
			if (err) {
				console.log('Database error: ', err);
				return res.status(500).json({ error: err, status: 500 });
			}
			console.log(result);
			return res.json({
				status: 'success',
				message: 'Land info has been added successfully!',
				data: result,
			});
		}
	);
});

app.listen(PORT, () => {
	console.log('Server is listening on port 3000');
});
