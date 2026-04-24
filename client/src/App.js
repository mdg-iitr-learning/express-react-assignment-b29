import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <MapContainer center={[29.8634, 77.8962]} zoom={15} doubleClickZoom={false} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution='&copy; OpenStreetMap contributors &copy; CARTO' />
      </MapContainer>
    </div>
  );
}

export default App;
