import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Watch } from 'lucide-react';
import { format } from 'date-fns';

export default function ClockSection() {
  const [time, setTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedTime, setSelectedTime] = useState(format(new Date(), 'HH:mm'));

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const secondsDegrees = (time.getSeconds() / 60) * 360;
  const minutesDegrees = (time.getMinutes() / 60) * 360 + (time.getSeconds() / 60) * 6;
  const hoursDegrees = (time.getHours() % 12 / 12) * 360 + (time.getMinutes() / 60) * 30;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Analog Clock */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center group hover:shadow-md transition-shadow">
          <h3 className="text-xs font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">Analog Interface</h3>
          <div className="relative w-48 h-48 border-8 border-gray-900 rounded-full bg-white shadow-2xl ring-4 ring-gray-50">
            {/* Hour Hand */}
            <div 
              className="absolute top-1/2 left-1/2 w-2 h-12 bg-gray-900 rounded-full origin-bottom"
              style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hoursDegrees}deg)` }}
            />
            {/* Minute Hand */}
            <div 
              className="absolute top-1/2 left-1/2 w-1.5 h-16 bg-gray-500 rounded-full origin-bottom"
              style={{ transform: `translateX(-50%) translateY(-100%) rotate(${minutesDegrees}deg)` }}
            />
            {/* Second Hand */}
            <div 
              className="absolute top-1/2 left-1/2 w-0.5 h-20 bg-red-500 rounded-full origin-bottom"
              style={{ transform: `translateX(-50%) translateY(-100%) rotate(${secondsDegrees}deg)` }}
            />
            {/* Center Pin */}
            <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gray-900 rounded-full -translate-x-1/2 -translate-y-1/2 ring-4 ring-white" />
            
            {/* Markers */}
            {[...Array(12)].map((_, i) => (
              <div 
                key={i}
                className="absolute top-0 left-1/2 w-1 h-3 origin-bottom"
                style={{ height: '50%', transform: `translateX(-50%) rotate(${i * 30}deg)` }}
              >
                <div className={`w-1 h-2 rounded-full ${i % 3 === 0 ? 'bg-gray-800 h-3' : 'bg-gray-200'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Digital Clock */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center group hover:shadow-md transition-shadow">
          <h3 className="text-xs font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">Digital Display</h3>
          <div className="text-7xl font-mono font-black tracking-tighter text-gray-900">
            {format(time, 'HH:mm:ss')}
          </div>
          <div className="mt-4 px-4 py-1 bg-gray-100 rounded-full text-gray-500 text-xs font-bold uppercase tracking-widest">
            {format(time, 'EEEE, MMMM do')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Time Picker */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <Watch className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Time Selection</h3>
          </div>
          <div className="space-y-4">
            <input 
              type="time" 
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl transition-all text-2xl font-black outline-none"
            />
            <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-700 text-sm font-bold flex items-center justify-between">
              <span>ACTIVE CONFIGURATION:</span>
              <span className="text-indigo-600">{selectedTime}</span>
            </div>
          </div>
        </div>

        {/* Date Picker */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider">Calendar Engine</h3>
          </div>
          <div className="space-y-4">
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-4 bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl transition-all text-2xl font-black outline-none"
            />
            <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-700 text-sm font-bold flex items-center justify-between">
               <span>SYSTEM DATE:</span>
               <span className="text-emerald-600">{format(new Date(selectedDate), 'MM/dd/yyyy')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
