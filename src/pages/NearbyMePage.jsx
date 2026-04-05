import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { MapPin, Navigation, Loader2, AlertCircle } from 'lucide-react';

// Fix Leaflet default icon for Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const userIcon = L.divIcon({
  html: `<div style="background:#3b82f6;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 0 0 4px rgba(59,130,246,0.4)"></div>`,
  iconSize: [16, 16], iconAnchor: [8, 8], className: '',
});

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function NearbyMePage() {
  const [ngos, setNGOs] = useState([]);
  const [userPos, setUserPos] = useState(null);
  const [geoError, setGeoError] = useState('');
  const [loading, setLoading] = useState(true);
  const [radius, setRadius] = useState(20);
  const defaultCenter = [20.5937, 78.9629]; // India center

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setUserPos([pos.coords.latitude, pos.coords.longitude]),
      () => setGeoError('Location access denied. Showing all NGOs on map.'),
      { enableHighAccuracy: true }
    );
    return onSnapshot(collection(db, 'ngos'), snap => {
      setNGOs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
  }, []);

  const nearby = userPos
    ? ngos.filter(n => n.lat && n.lng && haversine(userPos[0], userPos[1], n.lat, n.lng) <= radius)
    : ngos.filter(n => n.lat && n.lng);

  const mapCenter = userPos || defaultCenter;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm font-semibold mb-4">
            <MapPin className="w-4 h-4" /> Nearby NGOs
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
            NGOs <span className="text-gradient">Near You</span>
          </h1>
          <p className="text-slate-400">Discover verified organisations within {radius}km of your location</p>
        </div>

        {/* Geo error */}
        {geoError && (
          <div className="flex items-center gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-300 text-sm mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" /> {geoError}
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="glass rounded-xl px-4 py-3 flex items-center gap-3 flex-1">
            <Navigation className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-slate-300">
              {userPos ? `Location: ${userPos[0].toFixed(4)}, ${userPos[1].toFixed(4)}` : 'Fetching location...'}
            </span>
          </div>
          <label className="glass rounded-xl px-4 py-3 flex items-center gap-3">
            <span className="text-sm text-slate-400 whitespace-nowrap">Radius: {radius}km</span>
            <input type="range" min="5" max="100" value={radius} onChange={e => setRadius(+e.target.value)}
              className="w-24 accent-blue-500" />
          </label>
          <div className="glass rounded-xl px-4 py-3 text-center">
            <span className="text-white font-bold text-lg">{nearby.length}</span>
            <span className="text-slate-400 text-sm ml-2">NGOs found</span>
          </div>
        </div>

        {/* Map */}
        {loading ? (
          <div className="flex justify-center items-center h-[500px] glass rounded-2xl">
            <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
          </div>
        ) : (
          <div className="h-[500px] rounded-2xl overflow-hidden border border-slate-700">
            <MapContainer center={mapCenter} zoom={userPos ? 10 : 5} style={{ height: '100%', width: '100%' }}>
              <MapUpdater center={mapCenter} zoom={userPos ? 10 : 5} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {userPos && <Marker position={userPos} icon={userIcon}>
                <Popup><strong>You are here</strong></Popup>
              </Marker>}
              {nearby.map(ngo => (
                <Marker key={ngo.id} position={[ngo.lat, ngo.lng]}>
                  <Popup>
                    <div style={{ minWidth: 180 }}>
                      <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{ngo.name}</p>
                      <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>{ngo.category}</p>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${ngo.lat},${ngo.lng}`}
                        target="_blank" rel="noreferrer"
                        style={{ background: '#2563eb', color: 'white', padding: '4px 12px', borderRadius: 8, fontSize: 12, textDecoration: 'none', display: 'inline-block' }}>
                        Get Directions
                      </a>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        )}

        {/* NGO List */}
        {nearby.length > 0 && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearby.map(ngo => (
              <div key={ngo.id} className="glass-card p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {ngo.logoInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{ngo.name}</p>
                  <p className="text-slate-400 text-xs truncate">{ngo.address}</p>
                </div>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${ngo.lat},${ngo.lng}`}
                  target="_blank" rel="noreferrer"
                  className="flex-shrink-0 p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/40 transition-colors">
                  <Navigation className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
