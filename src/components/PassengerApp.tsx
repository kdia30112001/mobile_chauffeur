import { useState, useEffect } from 'react';
import { MapPin, Navigation2, Bus, X, Info, Clock, Route } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { line50Data } from '../data/line50';

interface PassengerAppProps {
  driverLocation: { lat: number; lng: number };
}

export function PassengerApp({ driverLocation }: PassengerAppProps) {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [busPositions, setBusPositions] = useState([
    { 
      id: 'AA513GC', 
      line: '50', 
      position: { x: 50, y: 50 }, 
      driver: 'Mamadou Diop',
      status: 'En cours',
      departure: line50Data.stops[0],
      arrival: line50Data.stops[line50Data.stops.length - 1],
      eta: '12 min',
      passengers: 42,
      color: '#007BFF',
      currentStop: 'Colobane',
      nextStop: 'Croisement Cambérène'
    },
    { 
      id: 'AA873ML', 
      line: '8', 
      position: { x: 35, y: 60 }, 
      driver: 'Ibrahima Ndiaye',
      status: 'En cours',
      departure: 'Colobane',
      arrival: 'Yoff',
      eta: '8 min',
      passengers: 35,
      color: '#10B981',
      currentStop: 'Médina',
      nextStop: 'Fass'
    },
    { 
      id: 'AA234KL', 
      line: '23', 
      position: { x: 60, y: 40 }, 
      driver: 'Ousmane Fall',
      status: 'En cours',
      departure: 'Parcelles',
      arrival: 'Sacré-Coeur',
      eta: '15 min',
      passengers: 28,
      color: '#F59E0B',
      currentStop: 'HLM',
      nextStop: 'Grand Yoff'
    },
  ]);

  // Update main bus position based on GPS
  useEffect(() => {
    setBusPositions(prev => 
      prev.map(bus => 
        bus.id === 'AA513GC' 
          ? { 
              ...bus, 
              position: { 
                x: 50 + (driverLocation.lng + 17.4677) * 1000,
                y: 50 + (driverLocation.lat - 14.7167) * 1000
              } 
            }
          : bus
      )
    );
  }, [driverLocation]);

  // Simulate other buses moving
  useEffect(() => {
    const interval = setInterval(() => {
      setBusPositions(prev =>
        prev.map(bus => {
          if (bus.id !== 'AA513GC') {
            return {
              ...bus,
              position: {
                x: bus.position.x + (Math.random() - 0.5) * 2,
                y: bus.position.y + (Math.random() - 0.5) * 2,
              },
            };
          }
          return bus;
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getLineColor = (color: string) => {
    return color;
  };

  return (
    <div className="h-full bg-gray-50 relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-white/95 backdrop-blur z-20 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">YoonuBus Bi</h2>
            <p className="text-gray-600">Bus en temps réel</p>
          </div>
          <div className="bg-green-100 rounded-full px-3 py-1">
            <p className="text-green-700">{busPositions.length} bus actifs</p>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="h-full pt-24 pb-4">
        <div className="h-full bg-gradient-to-br from-blue-50 to-green-50 relative rounded-3xl mx-4 overflow-hidden shadow-inner">
          {/* Simulated Map Grid */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full">
              <pattern id="passenger-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#007BFF" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#passenger-grid)" />
            </svg>
          </div>

          {/* Route Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 100 200 Q 250 400 300 500"
              stroke="#007BFF"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8,4"
              opacity="0.3"
            />
            <path
              d="M 150 250 Q 200 350 280 450"
              stroke="#10B981"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8,4"
              opacity="0.3"
            />
            <path
              d="M 200 150 Q 280 250 320 380"
              stroke="#F59E0B"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8,4"
              opacity="0.3"
            />
          </svg>

          {/* Bus Markers */}
          {busPositions.map((bus) => (
            <motion.div
              key={bus.id}
              className="absolute cursor-pointer z-10"
              style={{
                left: `${bus.position.x}%`,
                top: `${bus.position.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                x: 0,
                y: 0,
              }}
              transition={{ duration: 1, ease: 'linear' }}
              onClick={() => setSelectedBus(bus.id)}
            >
              {/* Pulse Effect */}
              <div 
                className="absolute inset-0 rounded-full opacity-20 animate-ping"
                style={{ backgroundColor: bus.color }}
              ></div>
              
              {/* Bus Icon */}
              <div 
                className="relative rounded-full p-3 shadow-lg"
                style={{ backgroundColor: bus.color }}
              >
                <Bus className="w-5 h-5 text-white" fill="white" />
              </div>
              
              {/* Line Number Badge */}
              <div 
                className="absolute -top-2 -right-2 rounded-full px-2 py-0.5 shadow-sm border-2 border-white"
                style={{ backgroundColor: bus.color }}
              >
                <span className="text-white">{bus.line}</span>
              </div>
            </motion.div>
          ))}

          {/* Stops Markers */}
          <div className="absolute top-1/4 left-1/4">
            <div className="bg-white rounded-full p-2 shadow-md border-2 border-gray-200">
              <MapPin className="w-3 h-3 text-gray-600" />
            </div>
          </div>
          <div className="absolute top-2/3 left-1/3">
            <div className="bg-white rounded-full p-2 shadow-md border-2 border-gray-200">
              <MapPin className="w-3 h-3 text-gray-600" />
            </div>
          </div>
          <div className="absolute bottom-1/4 right-1/3">
            <div className="bg-white rounded-full p-2 shadow-md border-2 border-gray-200">
              <MapPin className="w-3 h-3 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bus Info Bottom Sheet */}
      <AnimatePresence>
        {selectedBus && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-30 max-h-[60%]"
          >
            {(() => {
              const bus = busPositions.find(b => b.id === selectedBus);
              if (!bus) return null;

              return (
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="rounded-2xl p-3"
                        style={{ backgroundColor: `${bus.color}20` }}
                      >
                        <Bus className="w-6 h-6" style={{ color: bus.color }} />
                      </div>
                      <div>
                        <p className="text-gray-900">Ligne {bus.line}</p>
                        <p className="text-gray-500">{bus.id}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedBus(null)}
                      className="bg-gray-100 rounded-full p-2 hover:bg-gray-200"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-green-500 w-2 h-2 rounded-full animate-pulse"></div>
                    <p className="text-gray-600">{bus.status}</p>
                    <span className="text-gray-400">•</span>
                    <p className="text-gray-600">{bus.passengers} passagers</p>
                  </div>

                  {/* Current Position */}
                  {bus.id === 'AA513GC' && (
                    <div className="bg-blue-50 rounded-2xl p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Navigation2 className="w-4 h-4 text-blue-600" />
                        <p className="text-blue-900">Position actuelle</p>
                      </div>
                      <p className="text-gray-700">{bus.currentStop}</p>
                      <p className="text-gray-500">Prochain arrêt: {bus.nextStop}</p>
                    </div>
                  )}

                  {/* Route */}
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center gap-2 pt-1">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="w-0.5 h-12 bg-gray-300"></div>
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      </div>
                      <div className="flex-1 space-y-6">
                        <div>
                          <p className="text-gray-900">{bus.departure}</p>
                          <p className="text-gray-500">Départ</p>
                        </div>
                        <div>
                          <p className="text-gray-900">{bus.arrival}</p>
                          <p className="text-gray-500">Arrivée</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Info Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded-xl p-3">
                      <Clock className="w-5 h-5 text-blue-600 mb-2" />
                      <p className="text-gray-600">Arrivée estimée</p>
                      <p className="text-gray-900">{bus.eta}</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-3">
                      <Navigation2 className="w-5 h-5 text-purple-600 mb-2" />
                      <p className="text-gray-600">Chauffeur</p>
                      <p className="text-gray-900">{bus.driver}</p>
                    </div>
                  </div>

                  {/* Tarifs (pour ligne 50) */}
                  {bus.id === 'AA513GC' && (
                    <div className="mt-4 bg-gray-50 rounded-2xl p-4">
                      <p className="text-gray-900 mb-3">Tarifs par section</p>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {line50Data.sections.slice(0, 4).map((section) => (
                          <div key={section.id} className="flex items-center justify-between text-gray-700">
                            <span>{section.arrival}</span>
                            <span>{section.fare}f</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      {!selectedBus && (
        <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-gray-600" />
              <p className="text-gray-600">Appuyez sur un bus pour plus d'infos</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-gray-500">Mise à jour: 3s</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}