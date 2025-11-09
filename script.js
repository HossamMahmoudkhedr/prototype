import { requestApi } from './baseApi.js';

const mapElment = document.querySelector('.container');
// initialization map
var map = L.map('map').setView([30.033333, 31.233334], 50);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

// create marker
// L.marker([30.033333, 31.233334]).addTo(map);

async function getAllLands() {
	const res = await requestApi('/lands');
	res.data.forEach((el) => {
		const content = `<p>Land Name: ${el.name}</p>
            <p>Land owner: ${el.owner}</p>
            <p>Block: ${el.block}</p>
            <p>Land Size: ${el.size}</p>
            <p>Crops: ${el.crops}</p>
            `;
		createPopUp(el.lat, el.lng, content);
	});
	console.log(res);
}

getAllLands();

function createPopUp(x, y, content) {
	// L.popup().setLatLng([lat, lng]).setContent(content).openOn(map);
	// L.popup().setLatLng([lat, lng]).setContent(content).openOn(map);
	const popup = document.createElement('div');
	popup.classList.add('pop-up');
	popup.style.top = y + 'px';
	popup.style.left = x + 'px';
	popup.innerHTML = content;

	mapElment.appendChild(popup);
}

let currentLat = null;
let currentLng = null;

let x = null;
let y = null;

// Click event to get lat and lng
map.on('click', function (e) {
	console.log(e);
	x = e.containerPoint.x;
	y = e.containerPoint.y;
	handleShowForm();
});

const formContainer = document.querySelector('.form-container');
const form = document.querySelector('form');
const closeBtn = document.querySelector('.close');
const submit = document.querySelector('#submit');
const inputs = document.querySelectorAll('input');

function handleShowForm() {
	formContainer.classList.add('show');
}

function handleHideForm() {
	formContainer.classList.remove('show');
}

async function handleSubmit(e) {
	e.preventDefault();
	let data = {};

	inputs.forEach((input) => {
		data = { ...data, [input.name]: input.value };
		input.value = '';
	});
	const res = await requestApi('/add-land', 'POST', {
		lat: x,
		lng: y,
		...data,
		size: Number(data.size),
	});
	console.log(res);
	if (res.status === 'success') {
		createPopUp(
			x,
			y,
			`<p>Land Name: ${data.name}</p> 
            <p>Land owner: ${data.owner}</p>
            <p>Block: ${data.block}</p>
            <p>Land Size: ${data.size}</p>
            <p>Crops: ${data.crops}</p>
            `
		);

		handleHideForm();
		console.log(data);
	}
}

closeBtn.addEventListener('click', handleHideForm);
form.addEventListener('submit', handleSubmit);
