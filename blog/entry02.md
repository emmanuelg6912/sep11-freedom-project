# Entry 2
##### 12/11/26

### context

In my last blog entry, I talked about how I was using leaflet to create a gps for wheelchair acsessibility. I talked about what topics I had learned such as creating maps using tile layers, making markers, polygons, circles, and creating popups. And lastly, I learned how to create tracker for a users location. In this blog, I will talk about three different tinkers that I did in leaflet. The current engineering design process/EDP that I currently in, and the overally skills I will need to learn in order to understand my tool and work on my project 


### tinker 1 
My first tinker was to try installing leaflet into my IDE. I first looked into the documentation for leaflets installation to transfer leaflets assets to my IDE. The first step just requires using an npm to install leaflet which looks like this: ``npm install leaflet@beta`` then the next step is to import the given classes into your javascript such as the leaflet map, tile layers, and the css from leaflet. You can also create CDN's using import maps but I decided to just implement the npm. You can build from the source of leaflet using  ``npm install`` and ``npm run build`` to build leaflet inside of your ide 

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

Unfortunately my code wasnt working because I needed to include a bundler which basically holds all assets and builds for html, css, and javascript. One of these bundlers that I decided to use was ``Vite`` which is a installation for creating a template for a website inside of your IDE that makes loading code and websites more easier. In this case, I needed to use a bundler in order for the map to show up in my IDE. So instead of including an imported npm. I installed vite first, installed the npm for leaflet, and import the given classes into javascript while also deleting the imported javascript and css code. And to see if it was running, I used ``npm run dev`` and the map ended up showing up. 

```js
// 1. import vite bundler 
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


### tinker 3 

### Engineering design process 



### skills/takeways 


### sources

[leaflet installation](https://leafletjs.com/install.html)
[how to install vite](https://vite.dev/)

[Previous](entry01.md) | [Next](entry03.md)

[Home](../README.md)