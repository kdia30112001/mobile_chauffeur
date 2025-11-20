import { User, Mail, Phone, IdCard, Settings, Bell, HelpCircle, LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';

interface ProfileScreenProps {
  onLogout: () => void;
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const driver = {
    name: 'Mamadou Diop',
    email: 'mamadou.diop@yoonubus.sn',
    phone: '+221 77 123 45 67',
    driverId: 'DRV-2024-0015',
    licenseNumber: 'B-98765432',
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto pt-16 pb-8">
      {/* Header */}
      <div className="bg-[#007BFF] text-white px-6 py-8 rounded-b-3xl">
        <div className="text-center">
          <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <User className="w-12 h-12 text-[#007BFF]" />
          </div>
          <h2 className="text-white mb-1">{driver.name}</h2>
          <p className="text-white/80">{driver.driverId}</p>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
          <div className="p-4 flex items-center gap-3">
            <div className="bg-blue-100 rounded-full p-2">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-gray-500">Email</p>
              <p className="text-gray-900">{driver.email}</p>
            </div>
          </div>
          <div className="p-4 flex items-center gap-3">
            <div className="bg-green-100 rounded-full p-2">
              <Phone className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-gray-500">Téléphone</p>
              <p className="text-gray-900">{driver.phone}</p>
            </div>
          </div>
          <div className="p-4 flex items-center gap-3">
            <div className="bg-purple-100 rounded-full p-2">
              <IdCard className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-gray-500">Permis de conduire</p>
              <p className="text-gray-900">{driver.licenseNumber}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
          <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition">
            <div className="bg-gray-100 rounded-full p-2">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <span className="flex-1 text-left text-gray-900">Modifier le profil</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition">
            <div className="bg-gray-100 rounded-full p-2">
              <Settings className="w-5 h-5 text-gray-600" />
            </div>
            <span className="flex-1 text-left text-gray-900">Paramètres</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition">
            <div className="bg-gray-100 rounded-full p-2">
              <Bell className="w-5 h-5 text-gray-600" />
            </div>
            <span className="flex-1 text-left text-gray-900">Notifications</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition">
            <div className="bg-gray-100 rounded-full p-2">
              <HelpCircle className="w-5 h-5 text-gray-600" />
            </div>
            <span className="flex-1 text-left text-gray-900">Aide et support</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6">
        <Button
          onClick={onLogout}
          className="w-full h-14 bg-red-500 hover:bg-red-600 text-white rounded-2xl flex items-center justify-center gap-3"
        >
          <LogOut className="w-5 h-5" />
          <span>Déconnexion</span>
        </Button>
      </div>

      {/* Version */}
      <div className="text-center mt-6">
        <p className="text-gray-400">Version 1.0.0</p>
      </div>
    </div>
  );
}
