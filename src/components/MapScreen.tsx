import { useState, useEffect } from 'react';
import { MapPin, Navigation2, Maximize2, Minimize2 } from 'lucide-react';
import { Button } from './ui/button';
import { line50Data } from '../data/line50';

interface MapScreenProps {
  gpsEnabled: boolean;
  driverLocation: { lat: number; lng: number };
}

export function MapScreen({ gpsEnabled, driverLocation }: MapScreenProps) {
  const [sharingLocation, setSharingLocation] = useState(gpsEnabled);
  const [zoomLevel, setZoomLevel] = useState('normal');
  const [position, setPosition] = useState({ x: 50, y: 50 });

  // Animate bus position based on GPS updates
  useEffect(() => {
    if (gpsEnabled) {
      setPosition({
        x: 50 + (driverLocation.lng + 17.4677) * 1000,
        y: 50 + (driverLocation.lat - 14.7167) * 1000,
      });
    }
  }, [driverLocation, gpsEnabled]);

  return (
    <div className="h-full bg-gray-50 relative pt-16">
      {/* Map Container */}
      <div className="absolute inset-0 top-16">
        <div className="h-full bg-gradient-to-br from-blue-50 to-green-50 relative">
          {/* Simulated Map */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#007BFF" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Bus Icon (current position) */}
          <div
            className="absolute transition-all duration-1000 ease-linear"
            style={{
              top: `${position.y}%`,
              left: `${position.x}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="relative">
              {gpsEnabled && (
                <div className="absolute inset-0 bg-[#007BFF] rounded-full opacity-20 animate-ping"></div>
              )}
              <div className="relative bg-[#007BFF] rounded-full p-4 shadow-lg">
                <Navigation2 className="w-8 h-8 text-white" fill="white" />
              </div>
            </div>
          </div>

          {/* Route Markers */}
          <div className="absolute top-1/4 left-1/4">
            <div className="bg-green-500 rounded-full p-2 shadow-lg">
              <MapPin className="w-4 h-4 text-white" fill="white" />
            </div>
          </div>
          <div className="absolute bottom-1/4 right-1/4">
            <div className="bg-red-500 rounded-full p-2 shadow-lg">
              <MapPin className="w-4 h-4 text-white" fill="white" />
            </div>
          </div>

          {/* Route Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 100 200 Q 250 400 300 500"
              stroke="#007BFF"
              strokeWidth="4"
              fill="none"
              strokeDasharray="10,5"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>

      {/* Top Info Card */}
      <div className="absolute top-20 left-4 right-4 z-10">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-900 mb-1">Ligne 50 • AA513GC</p>
              <p className="text-gray-600">
                {line50Data.stops[0]} → {line50Data.stops[line50Data.stops.length - 1]}
              </p>
            </div>
            <div className="bg-green-100 rounded-full px-3 py-1">
              <p className="text-green-700">En cours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Current Location Button */}
      <div className="absolute right-4 bottom-32 z-10">
        <Button
          onClick={() => {}}
          className="w-14 h-14 rounded-full bg-white hover:bg-gray-50 shadow-lg border border-gray-200 flex items-center justify-center p-0"
        >
          <Navigation2 className="w-6 h-6 text-[#007BFF]" />
        </Button>
      </div>

      {/* Zoom Controls */}
      <div className="absolute right-4 bottom-52 z-10 flex flex-col gap-2">
        <Button
          onClick={() => setZoomLevel('max')}
          className="w-14 h-14 rounded-full bg-white hover:bg-gray-50 shadow-lg border border-gray-200 flex items-center justify-center p-0"
        >
          <Maximize2 className="w-5 h-5 text-gray-700" />
        </Button>
        <Button
          onClick={() => setZoomLevel('normal')}
          className="w-14 h-14 rounded-full bg-white hover:bg-gray-50 shadow-lg border border-gray-200 flex items-center justify-center p-0"
        >
          <Minimize2 className="w-5 h-5 text-gray-700" />
        </Button>
      </div>

      {/* Location Sharing Toggle */}
      <div className="absolute bottom-32 left-4 right-20 z-10">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className={`w-5 h-5 ${sharingLocation ? 'text-green-600' : 'text-gray-400'}`} />
              <div>
                <p className="text-gray-900">Partage de position</p>
                <p className="text-gray-500">{sharingLocation ? 'Activé - Mise à jour: 3s' : 'Désactivé'}</p>
              </div>
            </div>
            <button
              onClick={() => setSharingLocation(!sharingLocation)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                sharingLocation ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  sharingLocation ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}