# Tool Learning Log

## Tool: **Leaflet**

## Project: **Wheelchair GPS**

---

## LL1

### 10/19/26-10/23/26
* started browsing on leaflet
* started looking at the quick start guide for leaflet
*  to start using leaflet, copy and paste the given css file link and include a javascript file AFTER leaflet css
*  Then, create an id where you want your given map to be
* make sure to include a defined height in a css file
* I first tinkered with the setup process to see if it would work
* then I decided to tinker with the different coordinate locations

EX:
```js
const map = L.map('map').setView([10, -0.203], 13); //Im still not sure what this does

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([-20, -10]) // changing these given coordinates changed the position of the marker to the ocean!
.addTo(map)
.bindPopup('you are currently here')
.openPopup();
```

* based off of this, leaflet uses a different coordinate system with maps which may be confusing to understand
* Although my tool works for customizing maps and makes the whole process of making a map more easier, I still need a tool that could help with APIS and GPS features
* I'm going to try to tinker more with the different pins and also customizable markers that are in the leaflet and research more on tools that use GPS for people with disabilities.

* started testing out different pins and customizable marker
* there's many different shapes you can add such as triangles, circles, polygons, and you can customize their color, opacity, and radius for circles
EX:
```js
//circle example
var circle = L.circle([51.508, -0.11], {
color: 'red',
fillColor: '#f03',
fillOpacity: 0.5,
radius: 500
}).addTo(map);

//polygon/triangle example
var polygon = L.polygon([
[51.509, -0.08], // this represents the first point
[51.503, -0.06], // second point
[51.51, -0.047] //third point and so on...
]).addTo(map);

//marker example
var marker = L.marker([51.5, -0.09]).addTo(map);
```

* I noticed that you can also create popups that when the user clicks on a specific part of the map the alert states their given coordinate
EX:

```js
var popup = L.popup();


function onMapClick(e) {
popup
.setLatLng(e.latlng)
.setContent("You clicked the map at " + e.latlng.toString()) // this is the text that will be shown in the alert
.openOn(map); // this action will open the alert on the map
}
map.on('click', onMapClick); // map.on is allowing for the function to be called
```

* I tinkered more with the shapes and realized that with polygons, you can change its shape to whatever position of your choice. This can allow for the creation of even more shapes like squares, rectangles, octagons, pentagons etc...
* im still unsure as to what the different commands and actions inside of the functions do so I may need to research more about how these commands may work
* I'm going to learn how to implement these concepts into a mobile device if possible

* I started looking into the [leaflet on Mobile](https://leafletjs.com/examples/mobile/) tutorial
* to first set up the mobile positioning, you need to use specific css code

EX:
```js
body {
padding: 0;
margin: 0;
}
html, body, #map {
height: 100%;
width: 100vw; // note: its recommended to use vh for websites such as google chrome
}
```

* then you must place a line of code in the head of an html page which allows for the height of a given change to have a defined height and not its default

EX:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" /> 
```

* to allow for detection of user location, **geolocation** must be used to determine someone's location which is done in javascript using the ``.locate`` and ``setview`` javascript methods
* Although you only need to add this, you can also include markers to allow for more detail. In the document example, a function is created that uses the radius to determine how far in a specific amount of meters that you would be away from your house and ends it off with an error message just in case the location cannot be determined
EX:
```js
// code for head of html:
map.locate({setView: true, maxZoom: 16});

// code for javascript:
function onLocationFound(e) { // this determines where the user location will be
var radius = e.accuracy;

L.marker(e.latlng).addTo(map)
.bindPopup("You are within " + radius + " meters from this point").openPopup();

L.circle(e.latlng, radius).addTo(map);
}

function onLocationError(e) { // this will give an error message to the user if the location cannot be found
alert(e.message);
}

map.on('locationerror', onLocationError);

map.on('locationfound', onLocationFound);
```
* I need to research more on the coordinate system for leaflets because I don't seem to understand how the positioning of markers work and how to overall change coordinates to correspond to a specific area.
* I'm going to try and look more into accessible maps for leaflet and see how they may function while also researching more on map coordinates

* I researched more into [basic leaflet accessibility](https://leafletjs.com/examples/accessibility/)
* Leaflet has accessible maps that don't require the use of using a mouse to access different part of a map
* This can be done in two ways
1. including labeled markers for user location
EX:
```js
var marker = L.marker([50.4501, 30.5234],
{alt: 'Kyiv'}).addTo(map) // "Kyiv" is the accessible name of this marker
.bindPopup('Kyiv, Ukraine is the birthplace of Leaflet!');
```
2. having decorative maps that don't need to be zoomed in or zoom out
EX:
```js
<div id='decorative-map' inert></div>
<script src='https://unpkg.com/wicg-inert@latest/dist/inert.min.js'></script>
```
3. testing out maps
4. trying out different plugins
* I then looked into how leaflets coordinate system worked
* leaflet uses something called a **Spatial reference system**/**coordinate reference system** or short for CRF
* CRF coordinate systems use the distance of pixels from a screen whether it would be a phone to a computer 
* coordinate systems in leaflet work as ``[y,x]`` coordinates/``lat lng``
EX: [15,60] = indian ocean, [40.7, -74] = new york

* I decided to try out a bunch of different coordinate positions to see what would happen
* I'm not really sure how to precisely locate these positions.
* I'm going to try to look more into the different types of leaflet commands and how they work

* I decided to look more into how to properly locate coordinates using the CRF coordinate system
* I found a article from a organization called [QGIS](https://docs.qgis.org/3.44/en/docs/gentle_gis_introduction/coordinate_reference_systems.html)
* Basically, how it works is that maps are put into map projections which are when maps change from 3d to 2d.
* sometimes map projection can also apply for globes but it's more difficult
* map projections will usually look like a circular graph which what ends of allowing for the creation of more accurate graphs
This is what a map projection looks like
![alt text](../leaflet-images/image.png)
* Although the process is difficult, there are usually projection map references that give the coordinate positionings which is what I might try to use
* There is also another important factor that should be applied with projection maps and that is angles.
* projection maps have two different sections of angles. One being lines of latitude which are divided to 180 degree sections while lines of longitude only are divided into 60 degree sections
* Another useful tool that helps with coordinates is a **Universal Transverse Mercator/UTM**
* they have the same angles of 60 degrees but in equal sections of 6 degrees and longitude sections being at 180 degrees, with the only difference being that y values will increase from the south and x values increase from the west
* I want to see if there's any more references to these maps that can make looking for these coordinates more easier
* I'm going to try and learn more about using local APIs and how I would implement one from new york




## LL2
* I decided to focus today on tinkering more with the concepts ive learned on jsbin
* I wanted to tinker more on the inclusion of polygons, markers and circles
* I first added multiple coordinates that would create four different points. So I made four coordinates
```js
const polygon = L.polygon([
[37.77, -122.43],
[37.77, -122.41],
[37.86, -122.40],
[37.87, -122.41], // you can add as many points as you choose
], {
color: "red ",
fillOpacity: 0.4
}).addTo(map);
```
* What I noticed is that every time I would add an extra coordinate(in this case I included the coordinate ``[37.87, -122.41]``) it would change the dimensions of the polygon, turning it from a triangular shape to a quadrilateral. So basically I could include as many points as I could which may prove to be useful if I'm trying to include shaded regions. 
* With circles, it works the same but in this case, you can change the coordinates of the entire circle inside of the command called ``new circle`` which creates a new circle. They just included the given coordinates to state where you want the circle to be on the map. I also changed the fill opacity and fill color to see what it would do and saw that it changed the bolding and size of the circle shading, and the fill color just changed the color of the shading
```js
const circle = new Circle([51.508, -0.11], {
color: 'red',
fillColor: '#f03',
fillOpacity: 0.5,
radius: 500
}).addTo(map);
```
* Changing the fill opacity to 1 made the shading of the circle completely filled, increasing radius increased the overall size of the circle, and changing the coordinates of the circle changed where the circle was. Another thing I learned is that you can also include popups in your code which is pretty beat
EX:
```js
const circle = L.Circle([51.508, -0.11], {
color: 'red',
fillColor: '#f03',
fillOpacity: 0.5,
radius: 500
}).addTo(map);
circle.bindPopup("here is the circle") // when the user clicks on the circle the popup will say "here is the circle"
```

* I then decided try and create a map marker that would locate itself specifically in a random location in new york
1. I changed the coordinates of the map set view first that way so that the map could view itself in New York.
2. Then I decided to include a marker located at the coordinate point ``[40.68, -74]`` which changed the marker to a place in new york
3. Finally, I changed the coordinate of the map ``.setview`` to ``[40,68, -74]`` which changed the viewpoint of the map to only new york
* After this tinkering, I realized that it was also possible to change the zoom in feature by just increasing the value after the .setview command which can prove to be helpful in the future
* Im still unsure about how to make a gps system using only leaflet
* I might try and look up some youtube videos that focus on creating a working navigation system using leaflet only.
* Link to tinkering [here](https://jsbin.com/ridowukate/edit?html,css,js,output)


* Today I started to dig more deeper into gps systems and how to make navigation systems using only javascript
* I first came across a website called [opengeo](https://opengeo.tech/maps/leaflet-gps/) that had information on gps tracking in locations
* I first decided to look at the source code and take a closer look on how the code functions
* [heres the link of the raw code](https://opengeo.tech/maps/leaflet-gps/src/leaflet-gps.js)
*  The conditional statements act as a plugin for leaflet.js which is usually defined by the object of ``L.``. This L exists as a way to define content such as maps, windows, etc... and in this case, the statement is stating if define is equal to ``function.L`` and is equal to define.amd(amd/asynchronous module definition which is a format for organizing modules), this will then pass it to the function ``factory``.
* **Next** if ``module`` exists then it will load leaflet with ``factory(require("leaflet"))``, otherwise an error will occur using the global variable of ``window.L``
* Another thing to note is that leaflet has different settings that can be customized which
* so I decided to test it out on jsbin to see if my location would be tracked.
* I'm still a little confused on how to include the map before the inclusion of the GPS tracker because the GPS tracker wont work in jsbin. Maybe I should be tinkering on a different website?
* I decided to use my IDE to try out using the location tracker to see if that would change anything
* that also didn't work so I decided to look more into the actions for leaflet.
* Leaflet has many different types of methods that also seem to be placed in different groups

```js
// maps
L.map() //creates a map
map.setview([lattitude,longitude], zoom) // selects starting position and zoom
L.tileLayer("link here....png") //  sets up the background map(trees, streets, roads etc...)
// add to map
L.polygon([lattitude, longitude], [lattitude, longitude] and so on...)// includes a polygon
L.circle(latitude, longitude) // includes a circle
L.marker(latitude, longitude)// includes a marker
// adding controls
L.control.extend() //creates a new map control
L.DomEvent.on() //response to clicks
map.locate() //asks browser for location
map.addLayer()/map.removeLayer() //adds or removes location marker
```

* Since I already uses polygons, circles, and markers, I tinkered more with the inclusion of controls and maps
* I first noticed that you can change the layout of the code in 2d dimensional form. So all of the code, instead of being in one whole line of code, it can be sectioned which may help with organization
* I also included new actions such as ``zoom`` and set it to 12 ``minzoom`` was set to 3, and ``maxzoom was 19``. This meant that when I zoomed out the map it would only zoom out a set amount of times before it reached the value of 3 and the same vice versa.

```js
const map = L.map('map', {
center: [40.7, -74], //sets the position of the map
zoom: 12, // sets the starting zoom
minzoom:3, // sets the minimum zoom
maxzoom:19, //sets the maximum zoom
scrollwheelZoom: true // this will make it so that the user can use the scrollwheel to zoom in or out
});
```

* I'm going to try to look more into APIs and maybe research about their purpose and why there important
* I'm still a little confused on how to include controls for leaflets. I might try practicing more tomorrow if I have the time.

* today I went more further into research about API's and maybe tinker with how to use them
* I first looked into how API's work and I first found a website called [geeksforgeeks](https://www.geeksforgeeks.org/software-testing/what-is-an-api/)
* API(Application programming Interface) allows for the requesting and sharing of data of different softwares and applications
* This can be helpful because it allows for developers to access existing data and create apps faster from scratch and their data can be used for different app implementations such as adding maps, weather apps, etc...
* How this works is the client requests and API and that data request will go to the server in which the server will respond to the API and the API will respond back to the client which will either provide it with access or no. 
* there mainly consists four different types of API's
1. Public API's: available to users and developers
2. Designed only for organizations
3. partner API's: shared APIs to support business
4. Composite API's: a combination of of different APIs into a single request
* APIs can also be used in a variety of ways:
1. processing online payments
2. sharing customer data
3. integration of maps for mobile apps
4. Forecasting weather for apps
5. authentication through signing in and verifying their identity
6. social media access to permitted data and features
* After reading the documentation I wanted to look more into wheelchair accessibility map APIs that may be available to the public
* I then found something on github called an Accessible Navigation App which isn't a fully fledged app but it works as a starter build for accessible navigation. [heres the link](https://accessible-navigation-app.vercel.app/)
* Basically, how it works is that you type the origin place you currently are then type in the destination. After that, you will be given specific instructions on where to go and which turns to make in order               to make it to your destination
**PROS**
* the interface is given to developers which can prove to be useful for having a rough draft for websites
* UI is easy to use and the process is quick
* directions are specific and detailed
**CONS**
* Following the directions can take a long time
* navigation can get confusing because of the countless amount of steps
* the app is still WIP so there's still some features that need to be added
* I'm going to try and look more into the different folders of the app to see how it works
* I'm still not sure on how I would add this onto an app and im a little confused on how to even make an app on a mobile device  

## LL3
* I decided to keep looking into the code about GPS tracking so I forked a repository that I looked at my second learning log called [leaflet-gps]() which has a starter package for creating a location tracker button.
* I first looked into the next set of code for the GPS tracker to learn more about how the code works
* I noticed that there's an ``option`` function which basically works like a setting feature for a leaflet. It basically lets you turn off or on different settings on the leaflet by including a true or false statement. The rest of the code is css.
* For most of the code, it's mainly just code that's meant for creating the GPS that checks when the location button is clicked on. If this is true, then it searches for the user's location and sends the map to where they last were. If the user location cannot be found, then the user will be given an error stating that the location is not defined.
* now that I understood how the lines of code worked. I focused more on looking into what each command in the leaflet does in the code.
* I did a quick google search on the different commands in leaflet and I found a website called [yourdevkit](https://yourdevkit.com/cheat-sheet/leaflet) which basically functions as a little cheat sheet that helps with creating different parts in leaflet such as buttons, setting up maps, navigation, geolocation, adding controls,  using plugins, JSON etc...
Here's the new things that I learned:

```js
// using GEOJSON Layers
var geojsonLayer = L.geoJSON // creates a GeoJSON(set of map features) layer
`layerGroup.addLayer(marker) // adds a layer to the given layer group

`var customStyle = function(feature) { return {color: 'red', weight: 2}; };` // customize GeoJSON styling

`L.geoJSON(data, {style: customStyle}).addTo(map);`// applies custom styling to the GEOJSON map

// Handling events

`marker.on('click', function() { console.log('Marker clicked'); });` // creates an event listener that checks when a marker has been clicked on

`map.on('zoomend', function() { console.log('Map zoomed'); });` // creates an event listener for the map that checks when the map has been clicked on.

// including plugins

`npm install leaflet-plugin-name` // installs a plugin using npm

`import 'leaflet-plugin-name';` // imports a leaflet plugin

`L.pluginName().addTo(map);` // implements the plugin to your code
```

* After this, I decided to make a website that uses the topics that I learned about from leaflet to create a website that has a map covering the entire screen and including a button that makes it so that when the user clicks on the given button, their location will be tracked. If I have the time, I might try also including a GPS system if I get the time.

1. I first did the same steps that I first did by creating a defined variable called ``map`` then using ``L.map(`map`)`` then changing the positioning to New York using the ``.setview`` which changes the                    coordinate and the zoom in amount when the map is opened.

2. Then I used ``L.tilelayer`` to include the link to the given street map provided by leaflet but I decided to add the marker after I included the button tracker.

3. Next I added the link for the leaflet library so that the map could function for css and javascript. I also made sure to create an id called ``map`` which would change the width and height of the entire                   map.

4. After that, I used the leaflet-gps example from my last learning log to first create a button, creating an event listener that checks when the user clicks on the button. If this is true, then when the                    button is pressed, it will take the user to their location.

5. Finally I included an error message to make sure that if the user location is not found, then an error will show up stating that the location is not defined

* Unfortunately I ended up running into a problem while trying to load everything up. The map didn't pop up on the website. So I did a search as to why my code was doing this and it was because the addition of a map used ``LeafletMap`` to create the map location and I also added tileLayer. But with leaflets newest version, you must include ``L.map`` in order for the command to work. The same rule applies for adding              tile layers and every other addition. Another issue was that for adding tile layers, I didn't need to include the variable ``new`` before applying it. I just need to add ``L.tileLayer`` and include the link to the map from there.

* I want to try making a more simple system that does not require a button and just takes the user to their location right away and includes a GPS system when I get the time.

* today I focused more on learning about how to add leaflet code within my IDE because I still had been struggling with figuring out why my code wasn't popping up when I used http-server

* I looked more into the basics on the installation of leaflet to see if I was missing something. I noticed that for using npm/Node.js package manager, you needed to make sure to install [Vite](https://vite.dev/guide/) which is a build tool that helps in more quicker, and intuitive development experiences. So I decided to try it out and see what would happen. 

* I first deleted all the leaflet installation files to start over again. Then I installed vite in my project folder by using ``npm create vite@latest``. Lastly, I then added the npm installation for                       ``leaflet.js`` and put it in my leaflet-installation file.

* Unfortunately this didn't work and when I tried using http-server to run the website, it still showed me an error stating that the leaflet could not be loaded.

* I decided to try again and reset all of the vote and leaflet installations and started with a fresh folder

* Instead of installing vite and leaflet together I installed vite first, cd into the project folder I created(which is ``acsessibilty-gps``), used npm install to import all the changes, and finally did npm                install leaflet to install all of the given leaflet files.

* Finally the map had been working in my IDE. The only changes I needed to add was the inclusion of my css to the src files instead of including all my css in a seperate css file that I was using, and my                   javascript needed to go inside main.js for vote.

* To finish everything off, I added a marker at a latitude of 51.5, and longitude of -0.09 using ``L.marker`` and the marker ended up in New York

* Im still trying to figure out how to include the location tracker for my code because although I included it properly, I need to change where all my code gets placed now that I understand that my code needs to           be in ``main.js`` and ``style.css``

* I'm going to try and add the location tracker for my next learning log and also try to customize the website a bit. I might also try and learn more about how creating a gps might work in more detail.

### LL4 
* Today I decided to look more into the inclusion of a gps which although I already learned about  I still wanted to find a more in depth and straight foward method. 

* I came across a [youtube video](https://youtu.be/VVj1LeHDd8U?si=Zr6ZJKUIxa2C1Z22) that gives examples of different routing methods that can be used in leaflet while also giving a link to a github repository that   as a more precise method of routing locations. Heres what I learned 

1. to manually create a route, use ``L.routing.control({})`` which will create a control that deternmines a starting marker and a end marker. Inside this control, include the waypoints of two different latitude coordinates which is set up with ``L.latling()`` and after that, a manual routing machine is made
* after that, I tried to change the coordinate position that way so that it would locate itself somewhere else
EX:
```js
L.routing .control{(
L.latling(40.1274, 40.8937)
L
)}.addTo(map) // make sure to always use .addTo(map) when including any controls!
```
2. You can also click and drag endpoint locations that you create. So if you wanted to make it so that the end marker takes you to a different location, you just need to click and move the marker manually

3. Lastly, you can include a click event that makes it so that when the user clicks on a specific endpoint, the marker will change its position to its endpoint. This makes it so that you can change the end location by just clicking on a part of the map
EX:
```js
map.on(`click`), function (e) { //when map is clicked on, the function runs
  var endMarker = L.marker[e.latling.lat e.latling.lng].addTo(map) // the varible runs in the function and the parameter of e is defined as e.latling.lat(user lattitude on click) and e.latling.lng(user longitude on click)
}
```
* Im going to try and use this information to tinker with creating my own navigation machine using the given information that I learned

* Although this is very helpful, I want to know more about how to create a marker that moves when the user is moving, however this is a way more complex topic that requires more knowledge of creating apps and tracking user locations. So I might save it for my beyond MVP.

* Today I tinkered more with navigation machines using jsbin based on what I learned yesterday from my youtube search.

* I first forked the repository that was linked from the youtube video and git cloned it into my repository and made sure that it was in a different folder 

* unfortunately, that didnt work because although I forked the given repository, because I used a public key, the repository didnt load in my IDE. So I decided to look more into any other changes made in the README file since the video that I watched was three years ago. 
    
* For building the file you just need to use NPM install with the only requirements needed being that you need an npm, node, and a grunt file. If you just want to use it, then include a link and script tag in the head of your html then tinker from there 

```js
<link rel="stylesheet" href="https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css" />
<script src="https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.js"></script> 
```

* im still alittle confused on how to add the file to my code 

* When I have the time, Im going to try and apply all these concepts that ive learned into another jsbin or into my vite file 

* Today I decided  To look more into the [GEOJSON](https://leafletjs.com/examples/geojson/) documentation for leaflet to learn more about how geojson works. 

* Geojson basically is a format for creating different data structures which primarily consist of geometrical features such as circles, lines, polygons, multi polygons etc... 

* These Geojson properties can be used to style leaflet maps within different locations 
  EX:
  ```js
  const geojsonFeature = { // create a variable 
    "type": "Feature", // geojson type 
    "properties": { // states the properties/content that is inside the geojson variable 
      "name": "Coors Field",  
      "amenity": "Baseball Stadium",
      "popupContent": "This is where the Rockies play!"
    },
    "geometry": { // sets the coordinate and the type of geometrical feature it will have
      "type": "Point",
      "coordinates": [-104.99404, 39.75621]
    }
  }; 
  ```
* to add a geojson feature, you need to also add a geojson layer 
EX:
```js
new GeoJSON(geojsonFeature).addTo(map); // make sure to use .addto(map)!
```

* Or you can also include a empty geojson layer and add from there 
EX:
```js
const myLayer = new GeoJSON().addTo(map);
myLayer.addData(geojsonFeature);
```

* you can also customize your polygons by including a ``style`` option which usually requires definining a variable and setting the color, weight, and opacity for the given polygon or any other shape of your choice. Then just make sure to create the geojson layer and use ``.addTo(map)`` to add the Geojson to the map. 
EX:
```js
const myStyle = {
	"color": "#ff7800",
	"weight": 5,
	"opacity": 0.65
};

new GeoJSON(myLines, {
	style: myStyle
}).addTo(map);
```

* The ``pointToLayer`` feature is used specifically for the customization of points because they function differently from the customization of polygons. 

* To add them, first add the options for the given marker you are creating, then a function is created outside of a geojson layer that will pass that given marker in a layer and will then add that into the map. 

```js
const geojsonMarkerOptions = { // marker options
	radius: 8,
	fillColor: "#ff7800",
	color: "#000",
	weight: 1,
	opacity: 1,
	fillOpacity: 0.8
};

new GeoJSON(someGeojsonFeature, { // creates the Geojson feature 
	pointToLayer(feature, latlng) {
		return new CircleMarker(latlng, geojsonMarkerOptions); // returns the layer 
	}
}).addTo(map); //adds to map
```

* I want to see more examples that show how these features may be useful for adding in for maps. 

* Im going to try and tinker with these concept that Ive learned to create a map that has different geojson markers in jsbin.

* Unfortunately my IDE wasnt working today so I decided to still mainly focus on learning my tool 

* I first came across the documentation for leaflets [zoom levels](https://leafletjs.com/examples/zoom-levels/)

* for maps, they usually are in the form of a singular image of 256 pixels wide and and 256 pixels high. So depending on the zoom, there will be multiple images or the map may look even more zoomed in. 

* for most methods, making maps requires the creation of an imaginary sphere inside of a cylinder then rolling it out to create a map. However ther are many different methods. [Heres a video that shows this](https://youtu.be/kIID5FDi2JQ)

* A good way to think about zoom levels is through a singular square that once it is zoomed in, the image divides into two to spread out and expand the image more. This repeats until the maximum zoom level is met 

* There are many different other methods for zooming in
1. you can use fractional zoom which just zooms with decimals 
  EX:
  ```js
  const map = new LeafletMap('map', {
	zoomSnap: 0.25
  });
  ```
2. you can also change zoom speeds depending on how you zoom in through the use of the ``zoomSnap`` and ``zoomDelta`` options. These options will either make box zooms more larger, make pinch zooms have less zoom, and change how much zoom buttons will zoom in or zoom out 

* There are many different options however these are usually the main concepts that allow for the different zoom features in leaflet 

* I wonder if other maps use these features 

* Im going to try and play around with these different zoom features in jsbin when I have the time

## LL5 

* today I decided to look more into the [layer groups and layers](https://leafletjs.com/examples/layers-control/) documentation to see how I could change some map layers and filter out map locations based off of what the user would want

* In some situations, you may want to add or remove the given layers that you are added. A way to fix this issue is to create a seperate variable that contains the different variables that you added into an array that way so that those specific markers are organized. These markers can be organized based on the variable you are given.
EX:

```js
const ittleton = new Marker([39.61, -105.02]).bindPopup('This is Littleton, CO.'), // first marker
		  denver = new Marker([39.74, -104.99]).bindPopup('This is Denver, CO.'), //second marker 
		  aurora = new Marker([39.73, -104.8]).bindPopup('This is Aurora, CO.'), //third marker 
    	golden = new Marker([39.77, -105.23]).bindPopup('This is Golden, CO.'); // fourth marker 

      const cities = new LayerGroup([littleton, denver, aurora, golden]); // markers are stored in a seperate variable
```  

* You can also control what layers you want to use in your map. Most of the layers consist of **base layers** which can only be seen once inside of your map. EX: tile layers. The second layer is called the overlays which are the inclusion of items or things that you want to add to your map. So you could add a different map background to your tile layer and create a toggle button that would make it so that you can switch between different kinds of maps. 

Heres the document example:
```js
const osm = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {  // osm tile layer(realistic steep map)
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'  // copyrights
});

const osmHOT = new TileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', { / c // hot tile layer(shows temp of locations)
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/"  target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'});//copyrights 

const map = new LeafletMap('map', {
	center: [39.73, -104.99],
	zoom: 10,
	layers: [osm, cities] //the map will contain these two given layers in one overlay that swirtch on and off
}); 
```

* you also need to create two objects/variables that will contain base layers on one, and layer groups on another. Inside of these variables the given maps/keys are shown which allows for the text of the controls while the corresponding values (e.g osm, hot etc...) are the refrencing point for the layer which allows it to change the map background 

EX:
```js
 const baseMaps = {
	"OpenStreetMap": osm, // corresponding value 
	"OpenStreetMap.HOT": osmHOT // corresponding value 
};

const overlayMaps = {
	"Cities": cities // corresponding value for overlay 
};
```

* After that, I decided to test out more with the use of overlays in my project to see how it would function 

1. I first made 5 different markers that showed the 5 boroughs of brooklyn, staten island, queens, the bronx, and Manhattan 

```js
 L.marker([40.8448, -73.8648]).bindPopup("the Bronx")
 L.marker([40.6782, -73.9442]).bindPopup("Brooklyn")
 L.marker([40.7831, -73.9712]).bindPopup("Manhattan")
 L.marker([40.7282, -73.7949]).bindPopup("Queens")
 L.marker([40.7831, -73.9712]).bindPopup("Staten Island ")
```

2.  After that, I copy and pasted the code for the different layer controls from the leaflet layer groups and layer controls documentation 

* I'm going to try and add the location tracker for my next learning log and also try to customize the website a bit. I might also try and learn more about how creating a gps might work in more detail.

* Im not sure on how to create a layer group for markers so I might need to research more about it

* today I decided to mainly focus on just tinkering with my tool and trying to include a GPS system, a tracker, and if possible, a layer group from saturday to sunday 

1. first I set the location of the map set view to new york which has a lattitude of ``40.71427°`` and a longitude of ``-74.00597°``  using ``.setView`` 

2. Then I included the L.routing.control that I learned about in my learning log number four but unfortunately that didnt work. What I needed to do was use the github repository from the youtube video that way so that the line of code would work. 

3. Because of this problem, I went back to the youtube video and looked at the link to the repository. Instead of cloning the repository, I used ``npm install`` to install the repository to my IDE and inside of my project folder to see if it would work 

4. I looked more into the repository and realized that there is no longer any changes being made so I needed to find a different way to create a gps function

5. I then decided to then focus on creating five different markers that show the different locations of each of the five burrows in new york. 

6. Unfortunately that didnt work so I tried changing L.marker to ``new L.marker`` then included the locations from there, but unfortunately that didnt work either. So instead I decided to just include ``new marker`` but that didnt work either. Instead of doing that, I decided to include the code in a different manner and putting ``.addTo(map)`` in my code to see if it would work and it ended up working 

7. I then decided to then include a location tracker based on what I learned on my first and second learning logs. I did this by including a function with the parameter of ``e`` that would then create a leaflet marker and a circle that would be added to the map in the form of a function. unfortunately, I was missing an index.html because I also needed to include some parts of code inside of an index.html so I decided to call it a day for today. 

* Im still stumped on how to add a location tracker to my javascript because I dont have any html to put the rest of the location tracker code

* Im going to work more on tinkering with all these topics that Ive learned and see if I can fix the location tracker issues

* Today I still was tinkering with the things that ive learned in leaflet and if possible to try and fix the location tracker issues and save including a gps for another time

* The only thing I was really missing was just an inclusion of a different line of code in my learning log that uses ``map.locate`` to locate the location of the user. The main issue is that the example that I worked on made it so that there was an estimate of how far the user was from their location rather then their location being specifically added so I didnt need to add anything to my html

* So I added the code into my html to see if the location was at least working and the code did work, but I wanted to make some changes to how the location would be tracked. So instead of having the full code that creates a variable called ``radius`` and the ``new circle`` marker, I just removed those lines of code and kept the rest the same, that way so that users location is exact and precise 

* To finish up my tinkering I just added a few changes to coordinates for the five burrows and made the locations more precise. 

* im going to try and learn more about making a gps because it still feels like a complicated process and most of the repositories that ive used arent really helpful so im gonna have to go more in depth on the topic of a gps. 

## LL6 

* This week im going to mainly focus on learning how to make a functioning gps and try and implement it onto my project. 

* I first searched up ``simple leaflet gps tracker`` but it was only showing how to track the users location which was not very helpful 

* So I decided to look into leaflets documentation to see if there were any commands or lines of code that may function as a gps. 

* I couldnt really find any information from leaflets documentation, so I decided to look outside of leaflets gps and typed something more specific along the lines of ``leaflet routing-machine`` because a leaflet gps tracker isnt really specific and routing-machines are completely different compared to gps trackers 

* I found an [article](https://dev.to/geoapify-maps-api/how-to-visualize-and-style-routes-on-a-leaflet-map-4ljk#the-goal-professional-route-styling) that has a step by step process on how to visualize and style routes from leaflet 

1. The first step is to plan out the goals that you have for creating the website, in this case I just want to add a working gps system with nothing else 

2. the next step is to create the map which is what I already did, it only requires the creation of a map variable then the inclusion of a street map link 

3. next the route of the map needs to be fetched. This means that the begining route is first stored in the form of a url that acts as the starting position of the map. This route url is then stored in a seperate function that fetches the route url and creates the features of the route 

4. then, render the given route using ``L.geoJSON`` feature using given styling options. These options usually involve changing the route color, route width,  opacity, and line cap/curviture of the edges in each route 

5. this step is optional, but you can also include shadows that way so that the markers can pop out more 

6. lastly, you can also include custom markers in the form of changing icon settings in the form of changing urls that change icons, opacity, size, and anchoring of popups 

*  Im going to try and implement this to my project and also try and learn more and look into including apps but that step is optional 

* im wondering about how I could use the user location to create a route from a specific destination. I also want to see how I could make a searchbar to make it so that the user chooses the location because this map is kind of a rough draft. 

* Today I decided to look more in depth about app implementation and how to include a map on android and ios if possible

* if you want to make a simple app(not really an app) on ios, you can create a book mark which will set the website to your homescreen. The only flaw is that you would need internet in order for the app to be working 

* I decided to search up ``how to create an app`` and saw a blog from a website called (GoodBarber)[https://www.goodbarber.com/blog/how-to-make-an-app/#1-get-your-app-idea-on-paper] that states the seven steps to creating a prototype app 

1. define your app idea

2. choose where your app will run 

3. choose how you want to build it 

4. Build and plan out your app. You can do this through websites that allow for app design and brainstorming of app features 

5. publish in the app store 

6. create continuous updates and fix problems from user feedback 

* I wanna try to make a brainstorm of how I want the build the app and maybe brainstorm some features I would like to add by friday 

* What I want to know is what websites have starter builds that arent so costly? 

* Today I decided to plan out the building of a starter app if I would start working on it and tinker with the routing-machine that I learned how to use on wednesday.  

heres the website I decided to use:

[wireframe](https://wireframe.cc/)

* I decided to first add a sort of loading screen at the begining which would lead to showing the map with a search bar on the side. I also included a setting feature that would change what the map would look like from a switch setting if possible for my actual draft. And lastly I made it so that the map was located in the middle and that there would be a drop down button that will show the given directions. 

![image](../tool/leaflet-images/mobile-app-draft.png)

* Since I was done with the draft, I decided to work on adding a routing machine based on what I learned on thursday

1. first I needed to make an api key to allow for the implementation of a routing machine. So I went to a website called [geoapify](https://www.geoapify.com/) and needed to sign up. So I signed up using github 

2. Then I made an api key by creating a seperate variable called key that defines the key as the api link 

3. next, I followed the same steps as I did with the blog post instructions, such as adding the api key to javascript, including functions to fetch the given route. But 

4. For the last step I decided to instead add a change in options such as changing the color of the markers, making the route more longer, including more markers, and changing the opacity of the markers and lines to find options that felt good for me and I finished it up by checking to see if it was working 

* Now that I have a website that currently has all the features I need, I want to try and make the navigation system work based on user input instead of it working for. So im going to llok more into Geoapify to see if theres anything I can learn off of it. 


<!--
* Links you used today (websites, videos, etc)
* Things you tried, progress you made, etc
* Challenges, a-ha moments, etc
* Questions you still have
* What you're going to try next
-->
