import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, MapPin, Clock, Users, MessageCircle, CheckCircle2, Info, ArrowRight, Send, X, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedButton } from '../components/ui/Motion';
import { SHUTTLE_ROUTES } from '../constants';

const BaturJalan = () => {
  const navigate = useNavigate();
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [step, setStep] = useState(1); // 1: List, 2: Seat Selection, 3: Confirmation
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: "Halo! Saya Driver Batur Jalan. Ada yang bisa saya bantu?", sender: 'driver', time: '10:00' }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const seats = Array.from({ length: 12 }, (_, i) => i + 1);
  const occupiedSeats = [3, 4, 7];

  const handleSeatClick = (seat: number) => {
    if (occupiedSeats.includes(seat)) return;
    setSelectedSeats(prev => 
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleBooking = () => {
    setStep(3);
    setTimeout(() => {
      navigate('/simulation', { 
        state: { 
          title: 'Tiket Shuttle Berhasil',
          mode: 'ticket',
          data: {
            title: `Shuttle: ${selectedRoute.from} - ${selectedRoute.to}`,
            date: '7 Mar 2026',
            time: selectedRoute.time.split(',')[0],
            location: 'Sembalun Center (Titik Jemput)',
            price: selectedRoute.price,
            seats: selectedSeats.join(', '),
            id: `SHL-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
          }
        } 
      });
    }, 2000);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg = { id: Date.now(), text: chatInput, sender: 'me', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');
    
    // Simulate driver response
    setTimeout(() => {
      const responses = [
        "Siap kak, saya standby di titik jemput ya.",
        "Oke kak, nanti saya kabari kalau sudah dekat.",
        "Baik kak, pastikan sudah di lokasi 15 menit sebelum keberangkatan ya.",
        "Siap, ada lagi yang bisa dibantu?"
      ];
      const driverMsg = { 
        id: Date.now() + 1, 
        text: responses[Math.floor(Math.random() * responses.length)], 
        sender: 'driver', 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setChatMessages(prev => [...prev, driverMsg]);
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  return (
    <PageWrapper className="pb-24 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#2D1B19]/80 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between shadow-lg">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </button>
        <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Batur Jalan Shuttle</h1>
        <button 
          onClick={() => setShowChat(true)}
          className="p-3 bg-gradient-to-br from-[#D3A376] to-[#B8860B] text-[#3E2522] rounded-2xl border border-[#D3A376]/20 shadow-[0_4px_15px_rgba(211,163,118,0.3)] active:scale-90 transition-all"
        >
          <MessageCircle size={20} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="p-6 space-y-8"
          >
            <div className="bg-gradient-to-br from-[#D3A376] to-[#B8860B] p-10 rounded-[50px] text-[#3E2522] shadow-[0_20px_50px_rgba(211,163,118,0.2)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Users size={120} />
              </div>
              <h2 className="text-3xl font-black mb-3 tracking-tighter">Mau ke Mana Hari Ini?</h2>
              <p className="text-[#3E2522]/80 text-sm font-bold">Pesan shuttle nyaman dengan harga transparan dan layanan prima.</p>
              
              <div className="mt-10 bg-[#3E2522]/10 backdrop-blur-md rounded-3xl p-5 flex items-center space-x-5 border border-[#3E2522]/20 shadow-inner">
                <div className="w-12 h-12 bg-[#3E2522]/20 rounded-2xl flex items-center justify-center shadow-lg">
                  <MapPin size={24} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Lokasi Penjemputan</p>
                  <p className="text-base font-black">Sembalun Center (Bale Desa)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black text-[#FDFBF7] tracking-tighter">Rute Populer</h3>
              <span className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest bg-[#D3A376]/10 px-3 py-1 rounded-full border border-[#D3A376]/20">
                Update 5 Menit Lalu
              </span>
            </div>
            
            <div className="space-y-5">
              {SHUTTLE_ROUTES.map(route => (
                <motion.div
                  key={route.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => { setSelectedRoute(route); setStep(2); }}
                  className="bg-gradient-to-br from-[#FFE0B2]/5 to-transparent p-6 rounded-[40px] border border-[#FFE0B2]/10 shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center justify-between cursor-pointer group transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-base font-black text-[#FDFBF7] group-hover:text-[#D3A376] transition-colors">{route.from}</span>
                      <div className="flex-1 h-px bg-gradient-to-r from-[#D3A376]/40 to-transparent" />
                      <ArrowRight size={16} className="text-[#D3A376]" />
                      <span className="text-base font-black text-[#D3A376]">{route.to}</span>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center text-[11px] text-[#D7CCC8]/60 font-black uppercase tracking-widest">
                        <Clock size={14} className="mr-2 text-[#D3A376]" />
                        {route.time.split(',')[0]}
                      </div>
                      <div className="flex items-center text-[11px] text-[#D7CCC8]/60 font-black uppercase tracking-widest">
                        <Users size={14} className="mr-2 text-[#D3A376]" />
                        {route.type}
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    <p className="text-xl font-black text-[#FDFBF7] mb-1">{route.price}</p>
                    <div className="flex items-center justify-end space-x-1">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Tersedia</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && selectedRoute && (
          <motion.div 
            key="seats"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-6"
          >
            <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] rounded-[50px] p-10 border border-[#D3A376]/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D3A376]/20 to-transparent" />
              
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-[#FDFBF7] mb-2 tracking-tighter">Pilih Kursi Anda</h2>
                <p className="text-[#D7CCC8]/40 text-xs font-bold uppercase tracking-widest">{selectedRoute.type} • {selectedRoute.from} - {selectedRoute.to}</p>
              </div>

              {/* Seat Map */}
              <div className="max-w-[220px] mx-auto grid grid-cols-3 gap-5 mb-12">
                {/* Driver Seat */}
                <div className="col-start-3 w-14 h-14 bg-[#FFE0B2]/5 rounded-2xl flex items-center justify-center mb-6 border border-[#FFE0B2]/10 shadow-inner">
                  <div className="w-7 h-7 border-2 border-[#D7CCC8]/20 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-[#D7CCC8]/10 rounded-full" />
                  </div>
                </div>
                
                {seats.map(seat => (
                  <button
                    key={seat}
                    disabled={occupiedSeats.includes(seat)}
                    onClick={() => handleSeatClick(seat)}
                    className={`w-14 h-14 rounded-2xl text-sm font-black transition-all duration-300 flex items-center justify-center relative group
                      ${occupiedSeats.includes(seat) ? 'bg-[#FFE0B2]/5 text-[#D7CCC8]/10 cursor-not-allowed border border-[#FFE0B2]/5' : 
                        selectedSeats.includes(seat) ? 'bg-gradient-to-br from-[#D3A376] to-[#B8860B] text-[#3E2522] shadow-[0_10px_20px_rgba(211,163,118,0.3)] scale-110 ring-4 ring-[#D3A376]/20' : 
                        'bg-[#2D1B19] border-2 border-[#FFE0B2]/10 text-[#D7CCC8]/40 hover:border-[#D3A376]/50 hover:text-[#FDFBF7] shadow-inner'}
                    `}
                  >
                    {seat}
                    {!occupiedSeats.includes(seat) && !selectedSeats.includes(seat) && (
                      <div className="absolute inset-0 bg-[#D3A376]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="flex justify-center space-x-8">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-full shadow-sm" />
                  <span className="text-[10px] font-black text-[#D7CCC8]/30 uppercase tracking-widest">Terisi</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#2D1B19] border-2 border-[#FFE0B2]/10 rounded-full shadow-sm" />
                  <span className="text-[10px] font-black text-[#D7CCC8]/30 uppercase tracking-widest">Tersedia</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#D3A376] rounded-full shadow-[0_0_10px_rgba(211,163,118,0.5)]" />
                  <span className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest">Pilihan</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFE0B2]/5 to-transparent p-8 rounded-[40px] border border-[#FFE0B2]/10 shadow-lg mb-8">
              <div className="flex items-center justify-between mb-5">
                <span className="text-sm font-black text-[#D7CCC8]/40 uppercase tracking-widest">Total Kursi</span>
                <span className="text-lg font-black text-[#FDFBF7]">{selectedSeats.length} Kursi</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#D7CCC8]/40 uppercase tracking-widest">Total Pembayaran</span>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#D3A376]">Rp {(selectedSeats.length * 150000).toLocaleString()}</span>
                  <p className="text-[10px] text-[#D7CCC8]/30 font-bold">Termasuk Pajak & Layanan</p>
                </div>
              </div>
            </div>

            <button
              disabled={selectedSeats.length === 0}
              onClick={handleBooking}
              className={`w-full h-20 rounded-[24px] font-black text-lg transition-all shadow-2xl flex items-center justify-center space-x-3
                ${selectedSeats.length > 0 
                  ? 'bg-gradient-to-r from-[#D3A376] to-[#B8860B] text-[#3E2522] shadow-[0_20px_40px_rgba(211,163,118,0.2)] active:scale-95' 
                  : 'bg-[#FFE0B2]/5 text-[#D7CCC8]/20 cursor-not-allowed border border-[#FFE0B2]/10'}
              `}
            >
              <span>Konfirmasi & Bayar</span>
              <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-[#2D1B19] flex flex-col items-center justify-center p-10 text-center"
          >
            <div className="relative mb-12">
              <motion.div 
                animate={{ scale: [1, 1.1, 1], rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border-4 border-[#D3A376]/10 rounded-full" 
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-32 h-32 border-4 border-[#D3A376] border-t-transparent rounded-full" 
              />
              <CheckCircle2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D3A376]" size={48} />
            </div>
            <h2 className="text-3xl font-black text-[#FDFBF7] mb-4 tracking-tighter">Memproses Pesanan</h2>
            <p className="text-[#D7CCC8]/60 text-base font-medium max-w-xs">Mohon tunggu sebentar, kami sedang mengamankan kursi terbaik untuk perjalanan Anda...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Driver Chat Simulation Modal */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-end justify-center p-4"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-[#2D1B19] w-full max-w-md h-[80vh] rounded-t-[50px] flex flex-col overflow-hidden border-t border-[#D3A376]/20 shadow-2xl"
            >
              {/* Chat Header */}
              <div className="p-8 bg-[#3E2522] border-b border-[#FFE0B2]/10 flex items-center justify-between shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-[#D3A376] rounded-2xl flex items-center justify-center shadow-lg">
                      <Users size={24} className="text-[#3E2522]" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#3E2522] rounded-full shadow-sm" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-[#FDFBF7] tracking-tight">Driver Batur Jalan</h3>
                    <p className="text-[10px] text-green-400 font-black uppercase tracking-widest flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2 animate-pulse" />
                      Aktif Sekarang
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-3 bg-[#FFE0B2]/5 text-[#D3A376] rounded-xl border border-[#FFE0B2]/10">
                    <Phone size={20} />
                  </button>
                  <button 
                    onClick={() => setShowChat(false)}
                    className="p-3 bg-[#FFE0B2]/5 text-[#FDFBF7] rounded-xl border border-[#FFE0B2]/10"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
                {chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] p-5 rounded-[28px] shadow-lg relative ${
                      msg.sender === 'me' 
                        ? 'bg-gradient-to-br from-[#D3A376] to-[#B8860B] text-[#3E2522] rounded-tr-none' 
                        : 'bg-[#FFE0B2]/5 text-[#FDFBF7] border border-[#FFE0B2]/10 rounded-tl-none'
                    }`}>
                      <p className="text-sm font-bold leading-relaxed">{msg.text}</p>
                      <span className={`text-[8px] font-black uppercase tracking-widest mt-2 block opacity-40 ${
                        msg.sender === 'me' ? 'text-[#3E2522]' : 'text-[#D7CCC8]'
                      }`}>
                        {msg.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <div className="p-8 bg-[#3E2522]/50 backdrop-blur-xl border-t border-[#FFE0B2]/10">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="Ketik pesan untuk driver..."
                    className="flex-1 h-16 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl px-6 text-[#FDFBF7] placeholder:text-[#D7CCC8]/30 focus:outline-none focus:ring-2 focus:ring-[#D3A376]/50 shadow-inner"
                  />
                  <button
                    onClick={handleSendChat}
                    className="w-16 h-16 bg-gradient-to-br from-[#D3A376] to-[#B8860B] text-[#3E2522] rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
                  >
                    <Send size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

export default BaturJalan;
