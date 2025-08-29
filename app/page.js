"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { divIcon, Icon, point } from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

export default function Map() {
  const markers = [
    {
      geocode: [48.86, 2.3522],
      popUp: "Hello, I am pop up 1",
    },
    {
      geocode: [48.85, 2.3522],
      popUp: "Hello, I am pop up 2",
    },
    {
      geocode: [48.855, 2.34],
      popUp: "Hello, I am pop up 3",
    },
    {
      geocode: [48.86, 2.35],
      popUp: "Hello, I am pop up 4",
    },
    {
      geocode: [48.859, 2.351],
      popUp: "Hello, I am pop up 5",
    },
    {
      geocode: [48.857, 2.349],
      popUp: "Hello, I am pop up 6",
    },
    {
      geocode: [48.853, 2.348],
      popUp: "Hello, I am pop up 7",
    },
    {
      geocode: [48.851, 2.346],
      popUp: "Hello, I am pop up 8",
    },
  ];

  const customIcon = new Icon({
    iconUrl: "/location-pin.png",
    iconSize: [38, 38],
  });

  const createCustomClusterIcon = (cluster) => {
    return divIcon({
      html: `<div style="background-color: #1f77b4; width: 30px; height: 30px; border-radius: 50%; display: flex; justify-content: center; align-items: center; color: white; font-weight: bold; font-size: 12px;">${cluster.getChildCount()}</div>`,
      className: "custom-marker-cluster",
      iconSize: point(30, 30),
      iconAnchor: point(15, 15)
    });
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen w-full bg-white">
      <h1 className="text-3xl text-red-500 mb-4">My Leaflet Map</h1>
      <MapContainer
        center={[48.8566, 2.3522]}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "80vh", width: "80%", border: "2px solid #ccc" }}
      >
        {/* <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        /> */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg"
        />
        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createCustomClusterIcon}
        >
          {markers.map((marker, id) => (
            <Marker key={id} position={marker.geocode} icon={customIcon}>
              <Popup>{marker.popUp}</Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
