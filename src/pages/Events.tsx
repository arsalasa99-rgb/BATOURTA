import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, MapPin, Ticket, ExternalLink } from 'lucide-react';
import { PageWrapper, AnimatedCard, staggerContainer, fadeInUp, AliveIcon } from '../components/ui/Motion';

const events = [
  {
    id: 1,
    title: "Mandalika MotoGP 2024",
    date: "27-29 Sept 2024",
    location: "Mandalika Circuit",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    tag: "Partner Event",
    promo: "Diskon 20% Paket Sembalun"
  },
  {
    id: 2,
    title: "Festival Kopi Sembalun",
    date: "12 Okt 2024",
    location: "Sembalun Lawang",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
    tag: "Festival Lokal",
    promo: null
  },
  {
    id: 3,
    title: "Rinjani 100 Ultra",
    date: "25 Nov 2024",
    location: "Basecamp Sembalun",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop",
    tag: "Sport Tourism",
    promo: null
  },
  {
    id: 4,
    title: "Sembalun 7 Summits",
    date: "Des 2024",
    location: "Sembalun",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    tag: "Geowisata",
    promo: null
  }
];

export default function Events() {
  return (
    <PageWrapper className="pb-24 pt-6 px-6 min-h-screen bg-gradient-to-br from-[#2D1B19] to-[#3E2522]">
      <motion.header 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        className="mb-6 flex justify-between items-end"
      >
        <div>
          <h1 className="text-2xl font-bold text-[#FDFBF7] mb-1">Kalender Event</h1>
          <p className="text-[#D7CCC8] text-sm">Jejaring destinasi & event NTB.</p>
        </div>
      </motion.header>

      {/* Featured Event (Partner Integration) */}
      <AnimatedCard 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1 }}
        className="mb-8 relative rounded-3xl overflow-hidden h-64 shadow-xl group cursor-pointer border border-[#FFE0B2]/10"
        enableGlare={true}
      >
        <motion.img 
          src={events[0].image} 
          alt={events[0].title} 
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B19]/90 via-[#2D1B19]/20 to-transparent p-6 flex flex-col justify-end pointer-events-none">
          <div className="flex space-x-2 mb-2">
             <span className="bg-[#D3A376] text-[#3E2522] text-xs font-bold px-3 py-1 rounded-full shadow-sm">Partner Event</span>
             {events[0].promo && (
               <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center">
                 <Ticket size={12} className="mr-1" /> Extend Trip Promo
               </span>
             )}
          </div>
          <h2 className="text-2xl font-bold text-[#FDFBF7] mb-1">{events[0].title}</h2>
          <div className="flex items-center text-[#D7CCC8] text-sm space-x-4">
            <div className="flex items-center space-x-1">
              <CalendarIcon size={14} />
              <span>{events[0].date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin size={14} />
              <span>{events[0].location}</span>
            </div>
          </div>
          {events[0].promo && (
            <div className="mt-3 p-2 bg-[#FFE0B2]/10 rounded-lg border border-[#FFE0B2]/20 backdrop-blur-sm">
              <p className="text-xs text-[#FDFBF7]">
                <span className="font-bold text-[#D3A376]">Spesial:</span> Tunjukkan tiket MotoGP untuk dapatkan {events[0].promo}!
              </p>
            </div>
          )}
        </div>
      </AnimatedCard>

      {/* Event List */}
      <motion.h3 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.2 }}
        className="text-lg font-bold text-[#FDFBF7] mb-4"
      >
        Event Lokal Sembalun
      </motion.h3>
      
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {events.slice(1).map((event) => (
          <AnimatedCard
            key={event.id}
            variants={fadeInUp}
            className="glass-panel p-4 rounded-2xl flex space-x-4 bg-[#FFE0B2]/5 backdrop-blur-md border border-[#FFE0B2]/10"
            enableGlare={true}
          >
            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
               <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-[#FDFBF7] line-clamp-1">{event.title}</h4>
                <span className="text-[10px] font-bold text-[#D7CCC8] bg-[#FFE0B2]/10 px-2 py-0.5 rounded-full border border-[#FFE0B2]/20">{event.tag}</span>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex items-center text-[#D7CCC8] text-xs">
                  <AliveIcon icon={CalendarIcon} className="mr-1.5 w-3 h-3 text-[#D3A376]" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-[#D7CCC8] text-xs">
                  <AliveIcon icon={MapPin} className="mr-1.5 w-3 h-3 text-[#D3A376]" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </motion.div>
    </PageWrapper>
  );
}
