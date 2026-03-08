import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, Info, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';
import { CALENDAR_EVENTS } from '../constants';

const EventCalendar = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // Start at Jan 2026
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const totalDays = daysInMonth(currentYear, currentMonth);
  const startDay = firstDayOfMonth(currentYear, currentMonth);

  const calendarDays = [];
  for (let i = 0; i < startDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    calendarDays.push(i);
  }

  const getEventsForDay = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return CALENDAR_EVENTS.filter(event => event.date === dateStr);
  };

  return (
    <PageWrapper className="pb-24 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#2D1B19]/80 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </button>
        <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Kalender Event NTB 2026</h1>
        <div className="w-10" />
      </div>

      {/* Calendar Controls */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 border border-[#D3A376]/20 relative overflow-hidden">
          {/* Decorative light effect */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D3A376]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#D3A376]/5 rounded-full blur-3xl" />

          <div className="flex items-center justify-between mb-10 relative z-10">
            <h2 className="text-3xl font-black text-[#FDFBF7] tracking-tighter">
              {months[currentMonth]} <span className="text-[#D3A376] opacity-80">{currentYear}</span>
            </h2>
            <div className="flex space-x-3">
              <button onClick={prevMonth} className="p-3 bg-[#FFE0B2]/5 hover:bg-[#FFE0B2]/10 rounded-2xl transition-all border border-[#FFE0B2]/10 shadow-inner">
                <ChevronLeft size={20} className="text-[#D3A376]" />
              </button>
              <button onClick={nextMonth} className="p-3 bg-[#FFE0B2]/5 hover:bg-[#FFE0B2]/10 rounded-2xl transition-all border border-[#FFE0B2]/10 shadow-inner">
                <ChevronRight size={20} className="text-[#D3A376]" />
              </button>
            </div>
          </div>

          {/* Weekdays */}
          <div className="grid grid-cols-7 mb-6 relative z-10">
            {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map(day => (
              <div key={day} className="text-center text-[10px] font-black text-[#D7CCC8]/30 uppercase tracking-[0.2em]">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-3 relative z-10">
            {calendarDays.map((day, idx) => {
              const events = day ? getEventsForDay(day) : [];
              const hasEvent = events.length > 0;

              return (
                <div key={idx} className="aspect-square relative">
                  {day && (
                    <button
                      onClick={() => hasEvent && setSelectedEvent(events[0])}
                      className={`w-full h-full flex items-center justify-center rounded-2xl text-sm font-black transition-all duration-300
                        ${hasEvent 
                          ? 'bg-gradient-to-br from-[#D3A376] to-[#B8860B] text-[#3E2522] shadow-[0_10px_20px_rgba(211,163,118,0.3)] scale-110 ring-2 ring-[#D3A376]/20' 
                          : 'text-[#D7CCC8]/40 hover:bg-[#FFE0B2]/10 hover:text-[#FDFBF7]'
                        }`}
                    >
                      {day}
                      {hasEvent && (
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute bottom-2 w-1.5 h-1.5 bg-[#3E2522]/40 rounded-full"
                        />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upcoming Events List */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-black text-[#FDFBF7] tracking-tighter">Event Bulan Ini</h3>
          <span className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest bg-[#D3A376]/10 px-4 py-1.5 rounded-full border border-[#D3A376]/20 shadow-sm">
            {CALENDAR_EVENTS.filter(e => new Date(e.date).getMonth() === currentMonth).length} Event Terdaftar
          </span>
        </div>

        <div className="space-y-6">
          {CALENDAR_EVENTS
            .filter(e => new Date(e.date).getMonth() === currentMonth)
            .map(event => (
              <motion.div
                key={event.id}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setSelectedEvent(event)}
                className="bg-gradient-to-r from-[#FFE0B2]/5 to-transparent p-5 rounded-[32px] border border-[#FFE0B2]/10 shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex space-x-5 cursor-pointer group transition-all"
              >
                <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 shadow-lg border border-[#FFE0B2]/10">
                  <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-[9px] font-black text-[#D3A376] uppercase tracking-widest bg-[#D3A376]/10 px-3 py-1 rounded-lg border border-[#D3A376]/20">
                      {event.category}
                    </span>
                    <span className="text-[10px] text-[#D7CCC8]/40 font-bold tracking-tight">{event.date}</span>
                  </div>
                  <h4 className="text-base font-black text-[#FDFBF7] line-clamp-1 group-hover:text-[#D3A376] transition-colors">{event.title}</h4>
                  <div className="flex items-center text-[11px] text-[#D7CCC8]/60 mt-2 font-medium">
                    <MapPin size={12} className="mr-1.5 text-[#D3A376]" />
                    {event.loc}
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-end justify-center p-4"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-[#2D1B19] w-full max-w-md rounded-t-[50px] overflow-hidden border-t border-[#D3A376]/20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative h-72">
                <img src={selectedEvent.img} alt={selectedEvent.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B19] via-[#2D1B19]/20 to-transparent" />
                <button 
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-8 right-8 p-3 bg-black/40 backdrop-blur-xl text-white rounded-full border border-white/10 shadow-2xl"
                >
                  <X size={24} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-10">
                  <span className="text-[10px] font-black text-[#D3A376] uppercase tracking-[0.3em] mb-3 block">
                    {selectedEvent.category}
                  </span>
                  <h2 className="text-3xl font-black text-[#FDFBF7] tracking-tighter leading-tight">{selectedEvent.title}</h2>
                </div>
              </div>

              <div className="p-10">
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-[#FFE0B2]/5 rounded-2xl flex items-center justify-center border border-[#FFE0B2]/10 shadow-inner">
                      <CalendarIcon size={24} className="text-[#D3A376]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-[#D7CCC8]/40 font-black uppercase tracking-widest mb-1">Tanggal</p>
                      <p className="text-sm font-black text-[#FDFBF7]">{selectedEvent.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-[#FFE0B2]/5 rounded-2xl flex items-center justify-center border border-[#FFE0B2]/10 shadow-inner">
                      <MapPin size={24} className="text-[#D3A376]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-[#D7CCC8]/40 font-black uppercase tracking-widest mb-1">Lokasi</p>
                      <p className="text-sm font-black text-[#FDFBF7]">{selectedEvent.loc}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFE0B2]/5 p-8 rounded-[40px] mb-10 border border-[#FFE0B2]/10 shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Info size={100} />
                  </div>
                  <div className="flex items-center space-x-3 mb-4 relative z-10">
                    <Info size={18} className="text-[#D3A376]" />
                    <h5 className="text-xs font-black text-[#FDFBF7] uppercase tracking-widest">Informasi Lengkap</h5>
                  </div>
                  <p className="text-sm text-[#D7CCC8] leading-relaxed font-medium relative z-10">
                    {selectedEvent.desc}
                  </p>
                </div>

                <button 
                  onClick={() => navigate('/simulation', { 
                    state: { 
                      title: 'E-Tiket Event Resmi',
                      mode: 'ticket',
                      data: {
                        title: selectedEvent.title,
                        date: selectedEvent.date,
                        location: selectedEvent.loc,
                        time: '08:00 - Selesai',
                        price: 'FREE PASS',
                        id: `EVT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
                      }
                    } 
                  })}
                  className="w-full h-20 bg-gradient-to-r from-[#D3A376] to-[#B8860B] text-[#3E2522] rounded-[24px] font-black text-lg shadow-[0_20px_40px_rgba(211,163,118,0.2)] active:scale-95 transition-all flex items-center justify-center space-x-3"
                >
                  <span>Dapatkan E-Tiket Sekarang</span>
                  <ChevronRight size={24} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default EventCalendar;
