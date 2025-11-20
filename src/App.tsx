import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { MapScreen } from './components/MapScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { Navigation } from './components/Navigation';
import { GPSPermissionModal } from './components/GPSPermissionModal';
import { PassengerApp } from './components/PassengerApp';
import { StatusBar } from './components/StatusBar';

export default function App() {
  const [view, setView] = useState<'driver' | 'both'>('driver');
  const [currentScreen, setCurrentScreen] = useState<'splash' | 'login' | 'gps-permission' | 'dashboard' | 'map' | 'notifications' | 'history' | 'profile'>('splash');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [gpsEnabled, setGpsEnabled] = useState(false);
  const [driverLocation, setDriverLocation] = useState({ lat: 14.7167, lng: -17.4677 });

  // Simulate splash screen timeout
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Simulate GPS location updates every 3 seconds when GPS is enabled
  useEffect(() => {
    if (gpsEnabled && isLoggedIn) {
      const interval = setInterval(() => {
        setDriverLocation((prev) => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001,
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [gpsEnabled, isLoggedIn]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('gps-permission');
  };

  const handleGPSPermission = (granted: boolean) => {
    setGpsEnabled(granted);
    setCurrentScreen('dashboard');
    if (granted) {
      // Show both apps side by side
      setTimeout(() => setView('both'), 1000);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setGpsEnabled(false);
    setCurrentScreen('login');
    setView('driver');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-12">
      <div className={`flex gap-12 items-center transition-all duration-700 ${view === 'both' ? 'scale-95' : ''}`}>
        {/* Driver App - iPhone 15 Pro Mockup */}
        <div className="relative">
          {/* iPhone Frame */}
          <div className="relative bg-gradient-to-b from-gray-900 to-black rounded-[3.8rem] p-3.5 shadow-2xl" 
               style={{ 
                 boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 2px rgba(255, 255, 255, 0.1)'
               }}>
            
            {/* Screen */}
            <div className="bg-white rounded-[3.3rem] overflow-hidden relative" style={{ width: '393px', height: '852px' }}>
              {/* Dynamic Island */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-3xl z-50" 
                   style={{ width: '126px', height: '37px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)' }}>
                {/* Camera */}
                <div className="absolute top-2 left-6 w-6 h-6 bg-gray-900 rounded-full border border-gray-700"></div>
              </div>

              {/* Status Bar */}
              <StatusBar />
              
              <div className="h-full overflow-hidden">
                {currentScreen === 'splash' && <SplashScreen />}
                {currentScreen === 'login' && <LoginScreen onLogin={handleLogin} />}
                {currentScreen === 'gps-permission' && <GPSPermissionModal onPermission={handleGPSPermission} />}
                {currentScreen === 'dashboard' && <DashboardScreen onNavigate={setCurrentScreen} gpsEnabled={gpsEnabled} />}
                {currentScreen === 'map' && <MapScreen gpsEnabled={gpsEnabled} driverLocation={driverLocation} />}
                {currentScreen === 'notifications' && <NotificationsScreen />}
                {currentScreen === 'history' && <HistoryScreen />}
                {currentScreen === 'profile' && <ProfileScreen onLogout={handleLogout} />}
              </div>

              {isLoggedIn && currentScreen !== 'profile' && currentScreen !== 'gps-permission' && (
                <Navigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />
              )}

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-900 rounded-full opacity-40"></div>
            </div>

            {/* Reflection overlay */}
            <div className="absolute inset-0 rounded-[3.8rem] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Side Buttons */}
          <div className="absolute left-0 top-32 w-1 h-12 bg-gray-800 rounded-l shadow-inner"></div>
          <div className="absolute left-0 top-48 w-1 h-16 bg-gray-800 rounded-l shadow-inner"></div>
          <div className="absolute left-0 top-68 w-1 h-16 bg-gray-800 rounded-l shadow-inner"></div>
          <div className="absolute right-0 top-48 w-1 h-20 bg-gray-800 rounded-r shadow-inner"></div>

          {/* Label */}
          <div className="absolute -bottom-12 left-0 right-0 text-center">
            <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg">
              <p className="font-medium">Application Chauffeur</p>
            </div>
          </div>
        </div>

        {/* Passenger App - iPhone 15 Pro Mockup */}
        {view === 'both' && (
          <div className="relative animate-in fade-in slide-in-from-right duration-700">
            {/* iPhone Frame */}
            <div className="relative bg-gradient-to-b from-gray-900 to-black rounded-[3.8rem] p-3.5 shadow-2xl" 
                 style={{ 
                   boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 2px rgba(255, 255, 255, 0.1)'
                 }}>
              
              {/* Screen */}
              <div className="bg-white rounded-[3.3rem] overflow-hidden relative" style={{ width: '393px', height: '852px' }}>
                {/* Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-3xl z-50" 
                     style={{ width: '126px', height: '37px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)' }}>
                  {/* Camera */}
                  <div className="absolute top-2 left-6 w-6 h-6 bg-gray-900 rounded-full border border-gray-700"></div>
                </div>

                {/* Status Bar */}
                <StatusBar />
                
                <div className="h-full overflow-hidden">
                  <PassengerApp driverLocation={driverLocation} />
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-900 rounded-full opacity-40"></div>
              </div>

              {/* Reflection overlay */}
              <div className="absolute inset-0 rounded-[3.8rem] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Side Buttons */}
            <div className="absolute left-0 top-32 w-1 h-12 bg-gray-800 rounded-l shadow-inner"></div>
            <div className="absolute left-0 top-48 w-1 h-16 bg-gray-800 rounded-l shadow-inner"></div>
            <div className="absolute left-0 top-68 w-1 h-16 bg-gray-800 rounded-l shadow-inner"></div>
            <div className="absolute right-0 top-48 w-1 h-20 bg-gray-800 rounded-r shadow-inner"></div>

            {/* Label */}
            <div className="absolute -bottom-12 left-0 right-0 text-center">
              <div className="inline-block bg-yellow-500 text-gray-900 px-6 py-2 rounded-full shadow-lg">
                <p className="font-medium">Application Usager</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}