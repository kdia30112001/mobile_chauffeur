import { MapPin, Navigation2 } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface GPSPermissionModalProps {
  onPermission: (granted: boolean) => void;
}

export function GPSPermissionModal({ onPermission }: GPSPermissionModalProps) {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
        className="text-center"
      >
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-[#007BFF] rounded-full opacity-20 animate-ping"></div>
          <div className="relative bg-gradient-to-br from-[#007BFF] to-[#0056b3] rounded-full p-8">
            <Navigation2 className="w-16 h-16 text-white" />
          </div>
        </div>

        <h2 className="text-gray-900 mb-3">Autorisation GPS</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          YoonuBus Bi a besoin d'accéder à votre position GPS pour partager votre localisation en temps réel avec les usagers et le régulateur.
        </p>

        <div className="bg-blue-50 rounded-2xl p-4 mb-8 text-left">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-blue-100 rounded-full p-2 mt-1">
              <MapPin className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-900 mb-1">Position en temps réel</p>
              <p className="text-gray-600">Votre position sera mise à jour toutes les 3 secondes</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 rounded-full p-2 mt-1">
              <Navigation2 className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-900 mb-1">Trajet visible</p>
              <p className="text-gray-600">Les usagers pourront suivre votre bus sur la carte</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => onPermission(true)}
            className="w-full h-14 bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-xl"
          >
            Autoriser la localisation
          </Button>
          <Button
            onClick={() => onPermission(false)}
            variant="ghost"
            className="w-full h-14 text-gray-600 hover:bg-gray-100 rounded-xl"
          >
            Plus tard
          </Button>
        </div>

        <p className="text-gray-400 mt-6">
          Vous pouvez modifier ce paramètre à tout moment dans les réglages
        </p>
      </motion.div>
    </div>
  );
}
