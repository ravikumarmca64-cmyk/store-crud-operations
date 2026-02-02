import React from "react";

const Navbar = () => (
  // Enhanced Glassmorphism effect: Less opaque bg and subtle transition.
  <nav className="sticky top-0 z-50 bg-slate-900/85 backdrop-blur-lg text-white shadow-2xl shadow-slate-900/30 border-b border-slate-700 transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          {/* Logo Icon with slightly brighter Indigo accent */}
          <div className="bg-indigo-500 p-2 rounded-xl shadow-lg shadow-indigo-500/40 transition-transform duration-300 hover:scale-[1.02]">
            <span className="text-xl font-extrabold text-white">📦</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tighter text-slate-100">
            Spareparts <span className="text-indigo-400">Store</span>
          </h2>
        </div>

        
      </div>
    </div>
  </nav>
);

export default Navbar;