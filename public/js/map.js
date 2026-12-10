// Get coordinates from MongoDB through EJS
const mapElement = document.getElementById("map");

const latitude = Number(mapElement.dataset.latitude);
const longitude = Number(mapElement.dataset.longitude);

// Mapbox Map
mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",

  // Dynamic coordinates from database
  center: [longitude, latitude],

  zoom: 14,
});

// Marker on listing location
new mapboxgl.Marker({ color: "Red" })
  .setLngLat([longitude, latitude])
  .addTo(map)
  //show popup on marker
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h5>${listingTitle}</h5><p>Exact location provided after booking</p>`,
    ),
  );

// Navigation Control
map.addControl(new mapboxgl.NavigationControl());
