import { Home, Map, Bell } from 'lucide-react';

interface NavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function Navigation({ currentScreen, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: Home },
    { id: 'map', label: 'Carte', icon: Map },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-6 pt-2 z-50">
      <div className="flex items-center justify-around px-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 py-2 px-4 transition-colors"
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? 'text-[#007BFF]' : 'text-gray-400'
                }`}
              />
              <span
                className={`${
                  isActive ? 'text-[#007BFF]' : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
