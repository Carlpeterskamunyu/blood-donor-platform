import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DEFAULT_CENTER = [-1.2864, 36.8172]; // Nairobi, Kenya

export default function MapView({ markers = [], center = DEFAULT_CENTER, zoom = 11, height = 420 }) {
  return (
    <div className="lf-map-container" style={{ height }}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((m, i) =>
          m.type === 'pin' ? (
            <CircleMarker
              key={i}
              center={[m.lat, m.lng]}
              radius={8}
              pathOptions={{ color: '#e74c3c', fillColor: '#e74c3c', fillOpacity: 0.7 }}
            >
              <Popup>
                <strong>{m.blood_type || m.label}</strong>
                {m.description && <div>{m.description}</div>}
              </Popup>
            </CircleMarker>
          ) : (
            <Marker key={i} position={[m.lat, m.lng]}>
              <Popup>
                <strong>{m.label}</strong>
                {m.description && <div style={{ marginTop: 4 }}>{m.description}</div>}
              </Popup>
            </Marker>
          )
        )}
      </MapContainer>
    </div>
  );
}
