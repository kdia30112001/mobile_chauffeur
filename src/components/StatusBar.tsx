import { Wifi, Battery, Signal } from 'lucide-react';

export function StatusBar() {
  const currentTime = new Date().toLocaleTimeString('fr-FR', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className="absolute top-0 left-0 right-0 h-12 px-6 flex items-center justify-between z-50 text-gray-900">
      {/* Left side - Time */}
      <div className="flex-1">
        <p className="text-[15px] font-semibold tracking-tight">{currentTime}</p>
      </div>

      {/* Right side - Status icons */}
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <div className="flex items-center gap-0.5">
          <div className="w-0.5 h-2 bg-gray-900 rounded-full"></div>
          <div className="w-0.5 h-2.5 bg-gray-900 rounded-full"></div>
          <div className="w-0.5 h-3 bg-gray-900 rounded-full"></div>
          <div className="w-0.5 h-3.5 bg-gray-900 rounded-full"></div>
        </div>

        {/* WiFi */}
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path d="M7.5 11C8.05228 11 8.5 11.4477 8.5 12C8.5 12.5523 8.05228 13 7.5 13C6.94772 13 6.5 12.5523 6.5 12C6.5 11.4477 6.94772 11 7.5 11Z" fill="currentColor"/>
          <path d="M5.5 8.5C6.5 7.5 8.5 7.5 9.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M3.5 6.5C5.5 4.5 9.5 4.5 11.5 6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M1.5 4.5C4.5 1.5 10.5 1.5 13.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>

        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="w-6 h-3 border border-gray-900 rounded-[2px] relative">
            <div className="absolute inset-0.5 bg-gray-900 rounded-[1px]" style={{ width: '80%' }}></div>
          </div>
          <div className="w-0.5 h-1.5 bg-gray-900 rounded-r-sm"></div>
        </div>
      </div>
    </div>
  );
}
