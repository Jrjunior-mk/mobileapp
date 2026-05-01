import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Map as MapIcon, Info, Navigation } from 'lucide-react';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const mapTypes = {
  NORMAL: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  SATELLITE: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  TERRAIN: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
  HYBRID: "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
};

// Component to handle map centering
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

interface MapSectionProps {
  userLocation: [number, number] | null;
  setUserLocation: (pos: [number, number] | null) => void;
}

export default function MapSection({ userLocation, setUserLocation }: MapSectionProps) {
  const [mapType, setMapType] = useState<keyof typeof mapTypes>("NORMAL");
  const fallbackPos: [number, number] = [-4.015, 39.675]; // Mshomoroni
  const position = userLocation || fallbackPos;
  const hasLocation = !!userLocation;
  const [isLocating, setIsLocating] = useState(false);

  const handleLocate = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setUserLocation(newPos);
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setIsLocating(false);
    }
  };

  useEffect(() => {
    if (!userLocation) {
      handleLocate();
    }
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-600 border border-gray-100">
             <MapIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Interactive Map</h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">
              {hasLocation ? 'Position Synchronized' : 'Searching for Signal...'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleLocate}
            disabled={isLocating}
            className={`p-3 bg-white border border-gray-100 rounded-xl shadow-sm hover:bg-gray-50 active:scale-95 transition-all flex items-center gap-2 ${
              hasLocation ? 'text-emerald-600' : 'text-indigo-600'
            }`}
            title="Update my location"
          >
            <Navigation className={`w-5 h-5 ${isLocating ? 'animate-spin' : ''}`} />
            <span className="text-[10px] font-black uppercase tracking-widest">Relocate</span>
          </button>
          
          <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm">
            {(Object.keys(mapTypes) as Array<keyof typeof mapTypes>).map((type) => (
              <button
                key={type}
                onClick={() => setMapType(type)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  mapType === type 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 h-full relative rounded-[2rem] overflow-hidden border border-white shadow-2xl ring-8 ring-gray-100/50 z-0">
        <MapContainer 
          center={position} 
          zoom={hasLocation ? 15 : 13} 
          style={{ height: '100%', minHeight: '500px', width: '100%' }}
          scrollWheelZoom={true}
        >
          <ChangeView center={position} />
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url={mapTypes[mapType]}
          />
          <Marker position={position}>
            <Popup className="font-sans">
              <div className="text-xs font-bold text-gray-900">Your Current Position</div>
              <div className="text-[10px] text-gray-400 mt-1">{position[0].toFixed(6)}, {position[1].toFixed(6)}</div>
            </Popup>
          </Marker>
        </MapContainer>

        <div className="absolute bottom-4 left-4 z-[1000] bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg border border-gray-100 max-w-xs">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 italic">{hasLocation ? "Live Location" : "Default View"}</h4>
              <p className="text-xs text-gray-600 mt-1">
                Lat: {position[0].toFixed(4)}<br/>
                Lng: {position[1].toFixed(4)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
