import React, { useState } from 'react';
import { Settings, ChevronRight, ChevronLeft, Sun, Moon, Sunrise, Sunset, Clock, Calendar } from 'lucide-react';

export default function ZmanimDashboard() {
  const [currentMonth, setCurrentMonth] = useState('תמוז');
  const [currentYear, setCurrentYear] = useState('ה\'תשפ"ו');

  const zmanim = [
    { name: 'עלות השחר', time: '4:12', icon: <Moon size={18} className="text-slate-400" /> },
    { name: 'טו"ת', time: '4:20', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'זריחה', time: '5:43', icon: <Sunrise size={18} className="text-amber-400" /> },
    { name: 'ק"ש מג"א', time: '8:28', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'ק"ש גר"א', time: '9:11', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'ת. מג"א', time: '9:54', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'ת. גר"א', time: '10:22', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'חצות', time: '12:45', icon: <Sun size={18} className="text-yellow-400" /> },
    { name: 'מ. גדולה', time: '1:21', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'מ. קטנה', time: '4:54', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'פ. מנחה', time: '6:39', icon: <Clock size={18} className="text-slate-400" /> },
    { name: 'שקיעה', time: '7:50', icon: <Sunset size={18} className="text-orange-400" /> },
    { name: 'צאה"כ', time: '8:08', icon: <Moon size={18} className="text-indigo-300" /> },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#070b19] flex items-center justify-center p-4 font-sans text-slate-200">
      <div className="max-w-4xl w-full bg-[#111827] rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-slate-800 overflow-hidden flex flex-col md:flex-row relative">
        
        {/* אפקטי תאורה ברקע */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* חלק ימני - לוח שנה */}
        <div className="w-full md:w-1/2 p-8 flex flex-col z-10 border-l border-slate-800/50">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-black text-white tracking-tight drop-shadow-md">אופק ירושלים</h1>
            <button className="p-2.5 bg-slate-800/50 hover:bg-slate-700 rounded-xl text-slate-400 transition-colors border border-slate-700">
              <Settings size={20} />
            </button>
          </div>

          <div className="flex justify-between items-center bg-[#0a0f18] p-2.5 rounded-2xl border border-slate-800 mb-8 shadow-inner">
            <div className="flex items-center gap-2 flex-1 justify-center border-l border-slate-800/50">
              <button className="text-slate-600 hover:text-amber-500 transition-colors"><ChevronRight size={20}/></button>
              <span className="font-bold text-slate-300 min-w-[70px] text-center">חודש {currentMonth}</span>
              <button className="text-slate-600 hover:text-amber-500 transition-colors"><ChevronLeft size={20}/></button>
            </div>
            <div className="flex items-center gap-2 flex-1 justify-center">
              <button className="text-slate-600 hover:text-amber-500 transition-colors"><ChevronRight size={20}/></button>
              <span className="font-bold text-slate-300 min-w-[70px] text-center">שנה {currentYear}</span>
              <button className="text-slate-600 hover:text-amber-500 transition-colors"><ChevronLeft size={20}/></button>
            </div>
          </div>

          <div className="bg-[#0a0f18] p-5 rounded-2xl border border-slate-800 mb-6 shadow-inner">
            <div className="grid grid-cols-7 gap-1 text-center mb-3 border-b border-slate-800/50 pb-3">
              {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].map((day, i) => (
                <div key={day} className={`text-xs font-bold py-1 ${i === 6 ? 'text-amber-500' : 'text-slate-500'}`}>
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2 text-center pt-1">
              {[...Array(5)].map((_, i) => (
                <div key={`empty-${i}`} className="p-2"></div>
              ))}
              <div className="p-2 rounded-xl hover:bg-slate-800 cursor-pointer text-slate-300 font-medium transition-colors">א</div>
              <div className="p-2 rounded-xl hover:bg-slate-800 cursor-pointer text-slate-300 font-medium transition-colors">ב</div>
              
              <div className="p-2 rounded-xl hover:bg-slate-800 cursor-pointer text-slate-300 font-medium transition-colors">ג</div>
              <div className="p-2 rounded-xl hover:bg-slate-800 cursor-pointer text-slate-300 font-medium transition-colors">ד</div>
              <div className="p-2 bg-gradient-to-br from-amber-500 to-yellow-600 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.2)] rounded-xl font-black transform scale-110">ה</div>
              <div className="p-2 rounded-xl hover:bg-slate-800 cursor-pointer text-slate-300 font-medium transition-colors">ו</div>
            </div>
          </div>

          <div className="mt-auto bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-bold p-4 rounded-xl flex items-center justify-center gap-3">
            <Calendar size={18} />
            היום: 14/07/2026 -- ה' תמוז ה'תשפ"ו
          </div>
        </div>

        {/* חלק שמאלי - זמנים */}
        <div className="w-full md:w-1/2 p-8 z-10">
          
          <div className="flex gap-1.5 bg-[#0a0f18] p-1.5 rounded-2xl mb-8 border border-slate-800">
            {['זמנים', 'לימודים', 'אירועים', 'נתונים', 'כללי'].map((tab, idx) => (
              <button 
                key={tab}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${idx === 0 ? 'bg-slate-800 text-amber-400 shadow-lg border border-slate-700' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 h-[450px] overflow-y-auto pr-2 custom-scrollbar">
            {zmanim.map((zman, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-[#0a0f18] border border-slate-800 rounded-2xl hover:border-amber-500/40 hover:bg-slate-800/50 transition-all cursor-default group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:border-amber-500/30 transition-colors shadow-inner">
                    {zman.icon}
                  </div>
                  <span className="font-medium text-slate-400 group-hover:text-slate-200 transition-colors">{zman.name}</span>
                </div>
                <span className="text-xl font-black text-white tracking-wide">{zman.time}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}