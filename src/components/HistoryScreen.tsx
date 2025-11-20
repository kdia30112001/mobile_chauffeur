import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { line50Data } from '../data/line50';

export function HistoryScreen() {
  const history = [
    {
      id: 1,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[0],
      arrival: line50Data.stops[line50Data.stops.length - 1],
      date: "Aujourd'hui",
      time: '08:00 - 09:30',
      duration: '1h 30min',
      status: 'completed',
    },
    {
      id: 2,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[line50Data.stops.length - 1],
      arrival: line50Data.stops[0],
      date: "Aujourd'hui",
      time: '10:00 - 11:15',
      duration: '1h 15min',
      status: 'completed',
    },
    {
      id: 3,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[0],
      arrival: line50Data.stops[line50Data.stops.length - 1],
      date: 'Hier',
      time: '14:00 - 15:25',
      duration: '1h 25min',
      status: 'completed',
    },
    {
      id: 4,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[line50Data.stops.length - 1],
      arrival: line50Data.stops[0],
      date: 'Hier',
      time: '16:00 - 17:20',
      duration: '1h 20min',
      status: 'completed',
    },
    {
      id: 5,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[0],
      arrival: line50Data.stops[line50Data.stops.length - 1],
      date: '11 Nov',
      time: '08:00 - 09:35',
      duration: '1h 35min',
      status: 'completed',
    },
    {
      id: 6,
      line: 'Ligne 50',
      bus: 'AA513GC',
      departure: line50Data.stops[line50Data.stops.length - 1],
      arrival: line50Data.stops[0],
      date: '11 Nov',
      time: '10:00 - 11:10',
      duration: '1h 10min',
      status: 'completed',
    },
  ];

  return (
    <div className="h-full bg-gray-50 overflow-y-auto pt-16 pb-24">
      {/* Header */}
      <div className="bg-white px-6 py-6 border-b border-gray-100">
        <h1 className="text-gray-900 mb-1">Historique</h1>
        <p className="text-gray-600">Vos trajets effectués</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#007BFF] text-white rounded-lg">
            Tous
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            Cette semaine
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            Ce mois
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center">
            <p className="text-gray-900 mb-1">12</p>
            <p className="text-gray-500">Trajets</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center">
            <p className="text-gray-900 mb-1">18h 30min</p>
            <p className="text-gray-500">Temps total</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 text-center">
            <p className="text-gray-900 mb-1">245 km</p>
            <p className="text-gray-500">Distance</p>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="px-4 pb-4 space-y-3">
        {history.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-gray-900 mb-1">{trip.line} • {trip.bus}</p>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{trip.date}</span>
                </div>
              </div>
              <button className="text-[#007BFF] p-1">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-start gap-3 mb-3">
              <div className="flex flex-col items-center gap-2 pt-1">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="w-0.5 h-8 bg-gray-200"></div>
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <p className="text-gray-900">{trip.departure}</p>
                </div>
                <div>
                  <p className="text-gray-900">{trip.arrival}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{trip.time}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{trip.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}