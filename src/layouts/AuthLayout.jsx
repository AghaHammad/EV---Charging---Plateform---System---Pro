import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Shield, Zap } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-[#060B15] text-white flex flex-col font-sans selection:bg-blue-500/30">
      
      <nav className="px-8 py-6 flex items-center justify-between max-w-[1440px] mx-auto w-full">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight">VOLTCHARGE</span>
        </div>
        <div className="flex items-center space-x-8">
          <Link to="#" className="text-sm text-slate-400 hover:text-white transition-colors">Support</Link>
          <Link to="#" className="text-sm text-slate-400 hover:text-white transition-colors">Network Map</Link>
          <div className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center border border-slate-700/50 cursor-pointer hover:bg-slate-700 transition-colors">
            <Shield className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </nav>

      
      <main className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="max-w-[1200px] w-full grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
                <span className="text-[10px] font-bold text-blue-400 tracking-widest uppercase">Enterprise Ready</span>
              </div>
              <h1 className="text-[64px] leading-[1.1] font-bold tracking-tight">
                Powering the <span className="text-blue-500">Next</span><br />
                <span className="text-blue-500">Generation</span> of<br />
                Transit.
              </h1>
              <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                Connect to the most secure, high-speed EV charging network. Real-time analytics, automated billing, and smart route planning.
              </p>
            </div>

            {/* Car Image Card */}
            <div className="relative rounded-[32px] overflow-hidden border border-slate-800/30 group bg-[#0A101E] shadow-2xl shadow-blue-900/10">
              <img 
                src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=1200&h=800" 
                alt="EV Car" 
                className="w-full h-auto opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-1000 ease-out scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060B15] via-transparent to-transparent opacity-90"></div>
              <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay"></div>
              
              <div className="absolute bottom-10 left-10 flex items-center space-x-5">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/50 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <Zap className="w-7 h-7 text-white fill-current" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white tracking-tight">Smart Sync</p>
                  <p className="text-sm text-slate-400 font-medium opacity-70">Optimizing for 100% efficiency</p>
                </div>
              </div>

              <div className="absolute bottom-10 right-10 flex items-center -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-[#060B15] bg-slate-800 overflow-hidden shadow-2xl transform hover:-translate-y-1 transition-transform">
                    <img src={`https://i.pravatar.cc/150?u=ev_user_${i}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-[#060B15] bg-blue-600 flex items-center justify-center text-sm font-bold shadow-2xl">
                  +2k
                </div>
              </div>
            </div>
          </div>

          
          <div className="flex justify-center lg:justify-end">
            <Outlet />
          </div>
        </div>
      </main>

      
      <footer className="px-12 py-10 border-t border-slate-800/50">
        <div className="max-w-[1440px] mx-auto w-full flex flex-wrap items-center justify-between gap-8">
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-bold">12,403</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Stations Active</span>
          </div>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-bold">99.9%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Uptime</span>
          </div>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-bold">4.8m</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tons CO2 Saved</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Systems Normal</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;

