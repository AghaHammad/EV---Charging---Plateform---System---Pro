import React from 'react';

const MapView = () => {
  return (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center relative">
     
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://picsum.photos/seed/map/1200/800" 
          alt="Map Background" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
      </div>
      
      
      <div className="relative z-0 w-full h-full">
        {[
          { top: '30%', left: '40%', active: true },
          { top: '50%', left: '60%', active: false },
          { top: '20%', left: '70%', active: true },
          { top: '60%', left: '30%', active: true },
          { top: '40%', left: '20%', active: false },
        ].map((m, i) => (
          <div 
            key={i} 
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ top: m.top, left: m.left }}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-125 ${
              m.active ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            {m.active && (
              <div className="absolute -inset-1 bg-blue-500 rounded-full blur opacity-20 animate-ping"></div>
            )}
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 right-6 z-10 flex flex-col space-y-2">
        <button className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl text-white hover:bg-slate-800 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <button className="p-3 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-xl text-white hover:bg-slate-800 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-slate-800 shadow-2xl flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span className="text-xs font-bold text-white uppercase tracking-widest">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-slate-800 rounded-full"></div>
            <span className="text-xs font-bold text-white uppercase tracking-widest">Occupied</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
