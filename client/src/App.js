import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const Star_ICON = new L.divIcon({
  html: '<div style="font-size: 24px; text-shadow: 2px 2px 4px rgba(0,0,0,0.8);">⭐</div>',
  className: 'custom-star-icon',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function Map_Interaction({ onDoubleTap }) {
  useMapEvents({
    dblclick(e) {
      onDoubleTap(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function New_Snippet({ draft, onSubmit, onCancel }) {
  const [code, setCode] = React.useState("");
  const [password, setPassword] = React.useState("");

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ backgroundColor: "#1e1e1e", padding: "25px", borderRadius: "8px", width: "500px", display: "flex", flexDirection: "column", border: "1px solid #333", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
        <h3 style={{ color: "#00ffcc", marginTop: 0, marginBottom: "20px" }}>Post anything here</h3>

        <label style={{ color: "#aaa", marginBottom: "5px", fontSize: "12px", fontWeight: "bold" }}>Snippet</label>
        <textarea
          value={code}
          onChange={e => setCode(e.target.value)}
          placeholder="Paste your code here..."
          style={{ height: "200px", backgroundColor: "#111", color: "#00ffcc", border: "1px solid #444", borderRadius: "4px", padding: "10px", fontFamily: "monospace", marginBottom: "15px", resize: "vertical", outline: "none", whiteSpace: "pre", overflow: "auto" }}
          spellCheck="false"
        />

        <label style={{ color: "#aaa", marginBottom: "5px", fontSize: "12px", fontWeight: "bold" }}>Password (to edit it later)</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter a password (can used to edit it later)"
          style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444", borderRadius: "4px", padding: "10px", marginBottom: "25px", outline: "none" }}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onCancel} style={{ padding: "8px 16px", backgroundColor: "#444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}>Cancel</button>
          <button
            onClick={() => { if (code && password) onSubmit(code, password, draft.lat, draft.lng); }}
            style={{ padding: "8px 16px", backgroundColor: "#00ffcc", color: "black", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}
          >
            Drop A Mark
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [Snippets, Set_Snippets] = useState([]);
  const [Draft_Snippet, Set_Draft_Snippet] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5005/api/snippets')
      .then(res => res.json())
      .then(data => Set_Snippets(data));
  }, []);

  const Handle_Map_Double_Click = (lat, lng) => {
    Set_Draft_Snippet({ lat, lng });
  };

  const Handle_Create_Snippet = async (code, password, lat, lng) => {
    const response = await fetch('http://localhost:5005/api/snippets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, password, lat, lng })
    });

    if (response.ok) {
      const newSnippet = await response.json();
      Set_Snippets([...Snippets, newSnippet]);
      Set_Draft_Snippet(null);
    }
  };

  const Handle_Delete = async (id) => {
    const password = prompt("Enter the password to delete this:");
    if (password) {
      const response = await fetch(`http://localhost:5005/api/snippets/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (response.ok) {
        Set_Snippets(Snippets.filter(s => s.id !== id));
      } else {
        alert("Incorrect password!");
      }
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {Draft_Snippet && (
        <New_Snippet
          draft={Draft_Snippet}
          onSubmit={Handle_Create_Snippet}
          onCancel={() => Set_Draft_Snippet(null)}
        />
      )}
      <MapContainer
        center={[29.8634, 77.8962]}
        zoom={15}
        doubleClickZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
        />

        <Map_Interaction onDoubleTap={Handle_Map_Double_Click} />

        {Snippets.map(snippet => {
          if (snippet.lat === undefined || snippet.lng === undefined || snippet.lat === null || snippet.lng === null) {
            return null;
          }
          return (
            <Marker key={snippet.id} position={[snippet.lat, snippet.lng]} icon={Star_ICON}>
              <Popup maxWidth={400}>
                <div style={{ display: "flex", flexDirection: "column", backgroundColor: "#1e1e1e", padding: "15px", borderRadius: "8px", fontFamily: "monospace", minWidth: "250px" }}>
                  <div style={{ color: "#00ffcc", whiteSpace: "pre-wrap", overflowY: "auto", maxHeight: "200px", marginBottom: "15px" }}>
                    {snippet.code}
                  </div>
                  <button
                    onClick={() => Handle_Delete(snippet.id)}
                    style={{ backgroundColor: "#ff4444", color: "white", border: "none", cursor: "pointer", padding: "8px", width: "100%", borderRadius: "4px", fontWeight: "bold" }}
                  >
                    Delete Snippet
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default App;