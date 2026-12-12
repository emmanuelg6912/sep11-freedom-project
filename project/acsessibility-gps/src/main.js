
import 'leaflet/dist/leaflet.css';
import './style.css';
import L from 'leaflet';

const map = L.map('map').setView([40.71427, -74.00597], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

L.marker([-49.8448, -73.8648]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('The Bronx')
.openPopup();

L.marker([40.6782, -73.9442]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('Brooklyn')
.openPopup();

L.marker([40.7831, -73.9712]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('Manhattan')
.openPopup();

L.marker([40.7282, -73.7949]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('Queens')
.openPopup();

L.marker([40.7831, -73.9712]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('Staten Island')
.openPopup();

map.locate({setView: true, maxZoom: 16});

function onLocationFound(e) { // this determines where the user location will be
	L.marker(e.latlng).addTo(map)
	.bindPopup("this is your current location").openPopup()
}

function onLocationError(e) { // this will give an error message to the user if the location cannot be found
	alert(e.message);
}

map.on('locationerror', onLocationError);

map.on('locationfound', onLocationFound);

const routingUrl = `https://api.geoapify.com/v1/routing?waypoints=${waypoints.map(w => `${w.lat},${w.lon}`).join("|")}&mode=drive&apiKey=${API_KEY}`;

function fetchRoute() {
    fetch(routingUrl)
        .then(res => res.json())
        .then(data => {
            if (data.features?.length > 0) {
                routeFeature = data.features[0];
                renderRoute(routeFeature);
                renderMarkers();
                fitBounds();
            }
        });
}

/*
 L.marker([40.8448, -73.8648]).bindPopup("the Bronx")
 L.marker([40.6782, -73.9442]).bindPopup("Brooklyn")
 L.marker([40.7831, -73.9712]).bindPopup("Manhattan")
 L.marker([40.7282, -73.7949]).bindPopup("Queens")
 L.marker([40.7831, -73.9712]).bindPopup("Staten Island ")

 L.TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
});

L.TileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'});

L.map('map', {
	center: [39.73, -104.99],
	zoom: 10,
	layers: [osm, cities]
});
*/

