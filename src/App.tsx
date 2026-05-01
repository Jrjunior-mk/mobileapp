/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Clock as ClockIcon, 
  Map as MapIcon, 
  MessageSquare, 
  Phone, 
  Layers, 
  ChevronRight,
  Monitor,
  Smartphone,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ClockSection from './components/ClockSection';
import MapSection from './components/MapSection';
import TelephonySection from './components/TelephonySection';
import { cn } from './lib/utils';

type Section = 'Lesson 8' | 'Lesson 9' | 'Lesson 10';

const menuItems = [
  { id: 'Lesson 8', label: 'Time & Date', icon: ClockIcon, color: 'bg-indigo-500' },
  { id: 'Lesson 9', label: 'Maps', icon: MapIcon, color: 'bg-emerald-500' },
  { id: 'Lesson 10', label: 'Communication', icon: Phone, color: 'bg-pink-500' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(() => {
    return (localStorage.getItem('mob_active_section') as Section) || 'Lesson 8';
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(() => {
    const saved = localStorage.getItem('mob_user_location');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('mob_active_section', activeSection);
  }, [activeSection]);

  useEffect(() => {
    // Proactively request and store location on mount if not already present
    if ("geolocation" in navigator && !userLocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setUserLocation(newPos);
          localStorage.setItem('mob_user_location', JSON.stringify(newPos));
        }, 
        () => {
          // Fallback handled in MapSection
        }, 
        { enableHighAccuracy: false }
      );
    }
  }, [userLocation]);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div className="flex h-screen bg-[#F8F9FE] text-gray-900 font-sans overflow-hidden">
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Hidden on mobile, shown on lg */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ease-in-out z-50 shadow-2xl lg:static lg:translate-x-0",
          sidebarOpen ? "w-72" : "w-16",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-4 lg:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-200">
              <Smartphone className="w-6 h-6" />
            </div>
            {(sidebarOpen || mobileMenuOpen) && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col"
              >
                <span className="font-black text-xl tracking-tighter leading-none text-indigo-600 uppercase">Mobile</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">App</span>
              </motion.div>
            )}
          </div>
          {/* Mobile close button */}
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden p-2 text-gray-400 hover:bg-gray-50 rounded-lg">
             <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
        </div>

        <nav className="flex-1 mt-4 lg:mt-8 px-3 lg:px-4 space-y-1 lg:space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id as Section);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-4 p-3 lg:p-4 rounded-xl lg:rounded-2xl transition-all group relative overflow-hidden",
                activeSection === item.id 
                  ? "bg-gray-900 text-white shadow-xl lg:shadow-gray-200" 
                  : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-transform group-hover:scale-110 shrink-0",
                activeSection === item.id ? "text-white" : "text-gray-400"
              )} />
              {(sidebarOpen || mobileMenuOpen) && (
                <span className="font-bold text-xs lg:text-sm whitespace-nowrap">{item.label}</span>
              )}
              {activeSection === item.id && (sidebarOpen || mobileMenuOpen) && (
                <div className="absolute right-4 hidden lg:block">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 lg:p-6 hidden lg:block">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-400 border border-gray-200 transition-colors"
          >
            {sidebarOpen ? <ChevronRight className="w-5 h-5 rotate-180" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-16 lg:h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3 lg:gap-4">
            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-xl border border-gray-100 shadow-sm"
            >
              <Layers className="w-5 h-5" />
            </button>
            <div className="hidden xs:flex items-center gap-2 lg:gap-4">
              <div className="hidden md:block text-xs font-bold text-gray-400 uppercase tracking-widest">Module:</div>
              <div className="px-3 lg:px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-[10px] lg:text-sm font-black border border-indigo-100">
                {activeSection}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs lg:text-sm font-bold text-gray-900 uppercase tracking-tight">JR</span>
              <span className="text-[9px] lg:text-[10px] font-bold text-gray-400 uppercase tracking-widest">Lead Developer</span>
            </div>
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-indigo-600 rounded-xl border-2 border-white shadow-md flex items-center justify-center text-xs lg:text-sm text-white font-black">
              JR
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-gray-50/50">
          <div className="max-w-6xl mx-auto py-6 lg:py-10 px-4 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {activeSection === 'Lesson 8' && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 lg:p-10 border border-gray-100 shadow-sm relative overflow-hidden mb-6 lg:mb-10">
                      <div className="absolute top-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-indigo-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
                      <h1 className="text-2xl lg:text-4xl font-black text-gray-900 tracking-tighter mb-2 lg:mb-4 translate-z-10">Time & Date</h1>
                      <p className="text-gray-500 text-sm lg:text-base font-medium max-w-xl leading-relaxed">Precision-engineered clock components and native interactive pickers for seamless date and time selection.</p>
                    </div>
                    <ClockSection />
                  </div>
                )}

                {activeSection === 'Lesson 9' && (
                  <div className="space-y-6 lg:space-y-10">
                    <div className="bg-white rounded-3xl p-6 lg:p-10 border border-gray-100 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-emerald-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
                      <h1 className="text-2xl lg:text-4xl font-black text-gray-900 tracking-tighter mb-2 lg:mb-4">Geospatial Mapping</h1>
                      <p className="text-gray-500 text-sm lg:text-base font-medium max-w-xl leading-relaxed">Integrated mapping services with real-time user positioning and terrain analysis.</p>
                    </div>
                    <div className="flex-1 h-[600px] w-full">
                      <MapSection 
                        userLocation={userLocation} 
                        setUserLocation={(pos) => {
                          setUserLocation(pos);
                          if (pos) localStorage.setItem('mob_user_location', JSON.stringify(pos));
                        }} 
                      />
                    </div>
                  </div>
                )}

                {activeSection === 'Lesson 10' && (
                  <div className="space-y-6 lg:space-y-10">
                    <div className="bg-white rounded-3xl p-6 lg:p-10 border border-gray-100 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 lg:w-96 h-64 lg:h-96 bg-pink-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
                      <h1 className="text-2xl lg:text-4xl font-black text-gray-900 tracking-tighter mb-2 lg:mb-4">Communication Hub</h1>
                      <p className="text-gray-500 text-sm lg:text-base font-medium max-w-xl leading-relaxed">Direct telephony integration for native calling and messaging protocols.</p>
                    </div>
                    <TelephonySection />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Overlay - Hidden on small mobile to save space */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden xs:block">
           <div className="flex items-center gap-3 px-4 py-2 lg:px-6 lg:py-3 bg-white border border-gray-100 shadow-2xl rounded-xl lg:rounded-2xl">
              <div className="w-2 h-2 lg:w-3 lg:h-3 bg-indigo-500 rounded-full animate-pulse" />
              <div className="text-[8px] lg:text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">System Ready</div>
              <div className="h-4 w-px bg-gray-100" />
              <Info className="w-3 h-3 lg:w-4 lg:h-4 text-indigo-400 cursor-help" />
           </div>
        </div>
      </main>
    </div>
  );
}

