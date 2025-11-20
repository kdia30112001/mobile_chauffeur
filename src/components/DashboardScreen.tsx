import { useState } from 'react';
import { Bus, MapPin, Clock, Play, Square, User, ChevronRight, Navigation2, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { line50Data } from '../data/line50';

interface DashboardScreenProps {
  onNavigate: (screen: string) => void;
  gpsEnabled: boolean;
}

export function DashboardScreen({ onNavigate, gpsEnabled }: DashboardScreenProps) {
  const [tripActive, setTripActive] = useState(false);
  const [tripStatus, setTripStatus] = useState<'waiting' | 'ready' | 'confirmed' | 'in-progress'>('waiting');
  const [currentStopIndex, setCurrentStopIndex] = useState(0);

  const todayTrip = {
    line: 'Ligne 50',
    bus: 'AA513GC',
    departure: line50Data.stops[0],
    arrival: line50Data.stops[line50Data.stops.length - 1],
    time: '08:00',
    stops: line50Data.stops.slice(1, -1), // Arrêts intermédiaires
  };

  const handleStartTrip = () => {
    if (!gpsEnabled) {
      alert('Veuillez activer le GPS avant de démarrer le trajet');
      return;
    }
    
    if (tripStatus === 'waiting') {
      setTripStatus('ready');
      // Simulation: notification envoyée au régulateur
      setTimeout(() => {
        setTripStatus('confirmed');
      }, 2000);
    } else if (tripStatus === 'confirmed') {
      setTripActive(true);
      setTripStatus('in-progress');
    }
  };

  const handleEndTrip = () => {
    setTripActive(false);
    setTripStatus('waiting');
    setCurrentStopIndex(0);
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto pt-16 pb-24">
      {/* Header */}
      <div className="bg-[#007BFF] text-white px-6 py-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/80 mb-1">Bonjour,</p>
            <h2 className="text-white">Mamadou Diop</h2>
          </div>
          <button
            onClick={() => onNavigate('profile')}
            className="bg-white/20 rounded-full p-2 hover:bg-white/30 transition"
          >
            <User className="w-6 h-6 text-white" />
          </button>
        </div>
        
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
          <div className="flex items-center gap-2 mb-2">
            <Bus className="w-5 h-5" />
            <span>{todayTrip.line} • {todayTrip.bus}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p>{todayTrip.departure}</p>
              <div className="h-8 w-0.5 bg-white/30 ml-2 my-1"></div>
              <p>{todayTrip.arrival}</p>
            </div>
            <div className="text-right">
              <p className="text-white/80">{todayTrip.time}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trip Status */}
      {tripStatus !== 'waiting' && tripStatus !== 'in-progress' && (
        <div className="px-6 py-4">
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <div className="flex-1">
                <p className="text-amber-900">
                  {tripStatus === 'ready' && 'Notification envoyée au régulateur...'}
                  {tripStatus === 'confirmed' && 'Trajet confirmé par le régulateur'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Trip Control */}
      <div className="px-6 py-6">
        {!tripActive ? (
          <Button
            onClick={handleStartTrip}
            className="w-full h-16 bg-green-500 hover:bg-green-600 text-white rounded-2xl flex items-center justify-center gap-3"
          >
            <Play className="w-6 h-6" fill="white" />
            <span>
              {tripStatus === 'waiting' && 'Demander le départ'}
              {tripStatus === 'ready' && 'En attente de confirmation...'}
              {tripStatus === 'confirmed' && 'Démarrer le trajet'}
            </span>
          </Button>
        ) : (
          <Button
            onClick={handleEndTrip}
            className="w-full h-16 bg-red-500 hover:bg-red-600 text-white rounded-2xl flex items-center justify-center gap-3"
          >
            <Square className="w-6 h-6" fill="white" />
            <span>Terminer le trajet</span>
          </Button>
        )}
      </div>

      {/* Current Status */}
      {tripActive && (
        <div className="px-6 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-100 rounded-full p-2">
                <Navigation2 className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-900">Trajet en cours</p>
                <p className="text-gray-500">
                  {gpsEnabled ? 'Position partagée - Mise à jour: 3s' : 'GPS désactivé'}
                </p>
              </div>
              {gpsEnabled && (
                <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mini Map */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900">Position actuelle</h3>
            <button 
              onClick={() => onNavigate('map')}
              className="text-[#007BFF] flex items-center gap-1"
            >
              Voir carte
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="bg-gray-100 rounded-xl h-32 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-[#007BFF] mx-auto mb-2" />
              <p className="text-gray-600">Carte interactive</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stops List */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-3">Arrêts à venir</h3>
          <div className="space-y-3">
            {todayTrip.stops.map((stop, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  index === currentStopIndex ? 'bg-[#007BFF] text-white' : 
                  index < currentStopIndex ? 'bg-green-500 text-white' : 
                  'bg-gray-100 text-gray-400'
                }`}>
                  {index + 1}
                </div>
                <p className={
                  index === currentStopIndex ? 'text-gray-900' : 
                  index < currentStopIndex ? 'text-gray-500 line-through' : 
                  'text-gray-500'
                }>{stop}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <Clock className="w-5 h-5 text-[#007BFF] mb-2" />
            <p className="text-gray-500 mb-1">Trajets aujourd'hui</p>
            <p className="text-gray-900">3</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <MapPin className="w-5 h-5 text-green-600 mb-2" />
            <p className="text-gray-500 mb-1">Distance</p>
            <p className="text-gray-900">42 km</p>
          </div>
        </div>
      </div>
    </div>
  );
}