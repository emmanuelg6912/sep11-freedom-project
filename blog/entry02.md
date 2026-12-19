# Entry 2
##### 12/11/26

### Context

In my last blog entry, I talked about how I was using leaflet to create a GPS for wheelchair acsessibility. I talked about what topics I had learned such as creating maps using tile layers, making markers, polygons, circles, and creating popups. And lastly, I learned how to create a tracker for a user's location. In this blog, I will talk about three different tinkers that I made in leaflet. The current engineering design process/EDP that I currently in, and the overall skills I will need to learn in order to understand my tool and work on my project.

### Tinker 1

My first tinker was to try installing a leaflet into my IDE. I first looked into the documentation for leaflets installation to transfer leaflets assets to my IDE. The first step just requires using an npm to install leaflet which looks like this: ``npm install leaflet@beta`` then the next step is to import the given classes into your javascript such as the leaflet map, tile layers, and the css from leaflet. You can also create CDN's using import maps but I decided to just implement the npm. You can build from the source of leaflet using  ``npm install`` and ``npm run build`` to build leaflet inside of your ide.

```js
// 1. import npm
npm install leaflet@beta

// 2. import given classes to javascript
import {LeafletMap, TileLayer} from 'leaflet';
import 'leaflet/styles.css';

const map = new LeafletMap('map').setView([51.505, -0.09], 13);

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
   maxZoom: 19,
   attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
```

Unfortunately my code wasn't working because I needed to include a bundler which basically holds all assets and builds for html, css, and javascript. One of these bundlers that I decided to use was ``Vite`` which is an installation for creating a template for a website inside of your IDE that makes loading code and websites easier. In this case, I needed to use a bundler in order for the map to show up in my IDE. So instead of including an imported npm. I installed vite first, installed the npm for leaflet, and imported the given classes into javascript while also deleting the imported javascript and css code. And to see if it was running, I used ``npm run dev`` and the map ended up showing up.

```js
// 1. import vote bundler
npm create vite@latest

// 2. import leaflet npm
npm install leaflet@beta

// 3. import given classes to javascript
import {LeafletMap, TileLayer} from 'leaflet';
import 'leaflet/styles.css';

const map = new LeafletMap('map').setView([51.505, -0.09], 13);

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
   maxZoom: 19,
   attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// 4. run code to see if its working
npm run dev
```

### tinker 2

My second idea was to try out a new concept that I learned from leaflet which is creating layer groups and creating different layers. Creating layer groups can be useful because it can section your map features into separate groups. So for example, you could create five different types of city markers in an area and store them into a separate variable which can then be used to control what groups of markers you would like to change. [This example is in leaflets documentation](https://leafletjs.com/examples/layers-control/). They can also be useful when you want to change tile layers in leaflet that way so that the user can also customize how they want the website to look like. I then started tinkering on how I would group a set of given markers. I started out by making 5 different locations/boroughs located across new york and group them based on the 5 different boroughs of new york.

```js
const bronx = L.marker([-49.8448, -73.8648])
.addTo(map)
.bindPopup('The Bronx') // .bindPopup just creates a popup text where the given marker is
.openPopup();

brooklyn = L.marker([40.6782, -73.9442])
.addTo(map)
.bindPopup('Brooklyn')
.openPopup();

manhattan = L.marker([40.7831, -73.9712])
.addTo(map)
.bindPopup('Manhattan')
.openPopup();

queens = L.marker([40.7282, -73.7949])
.addTo(map)
.bindPopup('Queens')
.openPopup();

statenIsland = L.marker([40.7831, -73.9712])
.addTo(map)
.bindPopup('Staten Island')
.openPopup();
```

Lastly, I included a new layer group and stored it inside of a variable called ``boroughs`` and included all of the variables that I made into one layer group. Then I made sure to check if my code was working by typing ``npm run dev``.

```js
const boroughs = new LayerGroup([bronx, brooklyn, manhattan, queens, statenIsland]); // markers are stored in a separate variable called boroughs
```

### Tinker 3

My last tinker was mainly focused on creating and using a leaflet routing machine through the use of an API. I found a website called [geoapify](https://www.geoapify.com/) from an article from a website called [dev.to](https://dev.to/geoapify-maps-api/how-to-visualize-and-style-routes-on-a-leaflet-map-4ljk#the-goal-professional-route-styling). Geoapify basically creates a routing machine that you can customize from a given API. APIs are meant to be public assets that can be used by any users. There are many different types of API's but geoapify has public api keys that can be used to create routing machines. For the setup, you must first create the api key tile layer, then store it inside of a variable so that you have the routing machine url fetched/working. Next, a function should be made that has the variable fetched and a conditional that stores the rendering of the route and the given markers that you may include in your code. The rest of the given steps can be customized based on how the user wants the route to look like. So you can create and customize markers, create controls, add different colors, and include opacity and shadows the same way as you would use leaflet. The only difference is they must be defined as GEOJSON features.

```js
// 1. set up the geoapify routing machine
onst map = L.map("map", {zoomControl: false}).setView([48.8606, 2.3376], 13); // make sure to set up a map variable for customization.
L.control.zoom({position: "bottomright"}).addTo(map);

L.tileLayer(`https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}@2x.png?apiKey=${API_KEY}`, { // this creates the api tile layer
   attribution: '© <a href="https://www.geoapify.com/">Geoapify</a> © OpenMapTiles © OpenStreetMap',
   maxZoom: 20
}).addTo(map);

// 2. fetch the api route using a variable and a function that fetches that given route

const routingUrl = "https://..." // NOTE: this is a different api key that must be made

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

// 3. create and style to your liking
   // route line styling
routeLayer = L.geoJSON(feature, { // this changes the route line styling
   pane: "route-line",
   style: {
       color: routeColor,
       weight: routeWidth,
       opacity: routeOpacity,
       lineCap: "round",
       lineJoin: "round"
   }
}).addTo(map);
   // shadow styling
shadowLayer = L.geoJSON(feature, { // this changes the styling of the given shadows
   pane: "route-shadow",
   style: {
       color: shadowColor,
       weight: routeWidth + 4,
       opacity: shadowOpacity,
       lineCap: "round",
       lineJoin: "round"
   }
}).addTo(map);
   // icon/marker styling
const icon = L.icon({
   iconUrl: `https://api.geoapify.com/v2/icon?type=awesome&color=${color}&text=${number}&size=${size}&scaleFactor=2&apiKey=${API_KEY}`, // this sets up how the icon will look through an API key
   iconSize: [size * 0.75, size],
   iconAnchor: [size * 0.375, size - 3],
   popupAnchor: [0, -size + 5]
});

const marker = L.marker([wp.lat, wp.lon], {icon}) // this sets up the location of the given marker
   .bindPopup(`<strong>${wp.name}</strong><br>Waypoint ${idx + 1}`)
   .addTo(map);

   // inclusion of interactive controls
document.getElementById("route-color").addEventListener("input", (e) => {
   document.getElementById("route-color-value").textContent = e.target.value.toUpperCase();
   if (routeFeature) renderRoute(routeFeature);
});

document.getElementById("marker-type").addEventListener("change", renderMarkers);
```

### Engineering Design Process/EDP

I am currently in the second to third engineering design process. Now I'm currently researching more into my tool and I'm currently learning about how to make a routing-machine, as well as learning how to add different styles and using different controls in leaflet. I'm also currently starting to brainstorm possible ideas for how my project may look like, what parts of my tool I will be using, and how I want the layout to look like. I'm still currently brainstorming a possible solution for how my project will look but I'm also slowly starting to plan out and draft what I want my website to look like and plan out a possible solution to my problem.

### Skills/Takeaways

the skills that I need to have in order to be successful in this project is **How to learn**, **growth mindset**, and **embracing failure** For this project to be successful I have to be able to learn how to make changes to my code and setups because in my first tinker, I needed to completely change my code setup in my IDE in order for leaflet to be working so making sure that I'm consistent with my learning is important. Having a growth mindset is also important because tinkering with my tool comes with a lot of errors and debugging that can make learning my tool difficult. But getting help from classmates, teachers, and websites, can make tinkering less draining and allows me to grow my skills as I keep learning my tool. Embracing failure was also another important skill because being able to use failure as a form of improvement helps me have a better growth mindset and can make tinkering rewarding in a way through the constant failures that I may face in the future.

### Sources

[leaflet installation](https://leafletjs.com/install.html)

[how to install vite](https://vite.dev/)

[dev.to](https://dev.to/geoapify-maps-api/how-to-visualize-and-style-routes-on-a-leaflet-map-4ljk#the-goal-professional-route-styling)

[geoapify](https://www.geoapify.com/)

[layer groups and layers](https://leafletjs.com/examples/layers-control/)

[Previous](entry01.md) | [Next](entry03.md)

[Home](../README.md)