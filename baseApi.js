const URL = 'http://localhost:3000/api';

export async function requestApi(endpoint, method = 'GET', body = {}) {
	const config =
		method === 'POST' ? { method, body: JSON.stringify(body) } : {};
	try {
		const res = await fetch(`${URL}${endpoint}`, {
			headers: {
				'Content-Type': 'application/json',
			},
			...config,
		});
		return res.json();
	} catch (error) {
		console.log(error);
	}
}
