import { AlertCircle, AlertTriangle, Info, MapPin, Clock, CheckCircle } from 'lucide-react';

export function NotificationsScreen() {
  const notifications = [
    {
      id: 1,
      type: 'urgent',
      title: 'Incident signalé',
      message: 'Embouteillage sur la Route de Ouakam',
      time: '5 min',
      icon: AlertCircle,
      color: 'red',
    },
    {
      id: 2,
      type: 'warning',
      title: 'Changement d\'itinéraire',
      message: 'Déviation temporaire Ligne 15 - Éviter Point E',
      time: '15 min',
      icon: AlertTriangle,
      color: 'orange',
    },
    {
      id: 3,
      type: 'info',
      title: 'Message du régulateur',
      message: 'Rappel: Vérifier l\'état du bus avant départ',
      time: '1 h',
      icon: Info,
      color: 'blue',
    },
    {
      id: 4,
      type: 'success',
      title: 'Trajet complété',
      message: 'Votre trajet de 08:00 a été enregistré avec succès',
      time: '2 h',
      icon: CheckCircle,
      color: 'green',
    },
    {
      id: 5,
      type: 'info',
      title: 'Nouvel arrêt ajouté',
      message: 'Ligne 15: Nouvel arrêt à Ngor Almadies',
      time: '3 h',
      icon: MapPin,
      color: 'blue',
    },
    {
      id: 6,
      type: 'info',
      title: 'Horaire modifié',
      message: 'Départ de 14:00 avancé à 13:45',
      time: '5 h',
      icon: Clock,
      color: 'blue',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      red: 'bg-red-100 text-red-600',
      orange: 'bg-orange-100 text-orange-600',
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto pt-16 pb-24">
      {/* Header */}
      <div className="bg-white px-6 py-6 border-b border-gray-100">
        <h1 className="text-gray-900 mb-1">Notifications</h1>
        <p className="text-gray-600">Alertes et messages importants</p>
      </div>

      {/* Notifications List */}
      <div className="px-4 py-4 space-y-3">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="flex gap-3">
                <div className={`rounded-full p-2.5 flex-shrink-0 ${getColorClasses(notification.color)}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-gray-900">{notification.title}</p>
                    <span className="text-gray-400 flex-shrink-0">{notification.time}</span>
                  </div>
                  <p className="text-gray-600">{notification.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State (hidden when there are notifications) */}
      {notifications.length === 0 && (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="bg-gray-100 rounded-full p-6 mb-4">
            <Info className="w-12 h-12 text-gray-400" />
          </div>
          <p className="text-gray-900 mb-1">Aucune notification</p>
          <p className="text-gray-500">Vous êtes à jour</p>
        </div>
      )}
    </div>
  );
}
