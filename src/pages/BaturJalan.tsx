import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, MapPin, Clock, Users, MessageCircle, CheckCircle2, ArrowRight, Send, X, Phone, Car, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';
import { SHUTTLE_ROUTES } from '../constants';

export default function BaturJalan() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'cari' | 'beri'>('cari');
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [step, setStep] = useState(1); // 1: List, 2: Seat Selection, 3: Confirmation
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: "Halo! Saya Driver Batur Jalan. Ada yang bisa saya bantu?", sender: 'driver', time: '10:00' }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const seats = Array.from({ length: 6 }, (_, i) => i + 1); // Smaller car for ride-sharing
  const occupiedSeats = [2, 3];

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
          title: 'Booking Nebeng Berhasil',
          mode: 'ticket',
          data: {
            title: `Nebeng: ${selectedRoute.from} - ${selectedRoute.to}`,
            date: '7 Mar 2026',
            time: selectedRoute.time.split(',')[0],
            location: 'Titik Jemput Disepakati',
            price: selectedRoute.price,
            seats: selectedSeats.join(', '),
            id: `POOL-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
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
    
    setTimeout(() => {
      const driverMsg = { 
        id: Date.now() + 1, 
        text: "Siap kak, saya standby di titik jemput ya.", 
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
      <div className="sticky top-0 z-50 bg-[#2D1B19]/90 backdrop-blur-xl border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between shadow-lg">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </button>
        <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Batur Jalan</h1>
        <button 
          onClick={() => setShowChat(true)}
          className="p-2 bg-[#D3A376]/20 text-[#D3A376] rounded-full border border-[#D3A376]/30 hover:bg-[#D3A376] hover:text-[#3E2522] transition-colors"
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
            className="p-6 space-y-6"
          >
            {/* Tabs */}
            <div className="flex bg-[#FFE0B2]/5 p-1 rounded-2xl border border-[#FFE0B2]/10">
              <button
                onClick={() => setActiveTab('cari')}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${
                  activeTab === 'cari' 
                    ? 'bg-[#D3A376] text-[#3E2522] shadow-lg' 
                    : 'text-[#D7CCC8]/60 hover:text-[#FDFBF7]'
                }`}
              >
                Cari Tumpangan
              </button>
              <button
                onClick={() => setActiveTab('beri')}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${
                  activeTab === 'beri' 
                    ? 'bg-[#D3A376] text-[#3E2522] shadow-lg' 
                    : 'text-[#D7CCC8]/60 hover:text-[#FDFBF7]'
                }`}
              >
                Beri Tumpangan
              </button>
            </div>

            {activeTab === 'cari' ? (
              <>
                <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] p-8 rounded-[32px] text-[#FDFBF7] shadow-2xl relative overflow-hidden border border-[#D3A376]/20">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Car size={100} />
                  </div>
                  <h2 className="text-2xl font-black mb-2 tracking-tighter">Sistem Nebeng Bersama</h2>
                  <p className="text-[#D7CCC8]/80 text-xs font-medium max-w-[250px]">
                    Patungan biaya perjalanan dengan warga lokal atau sesama traveler menuju Sembalun.
                  </p>
                  
                  <div className="mt-6 bg-black/20 rounded-2xl p-4 flex items-center space-x-4 border border-white/5">
                    <div className="w-10 h-10 bg-[#D3A376]/20 rounded-xl flex items-center justify-center text-[#D3A376]">
                      <MapPin size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#D7CCC8]/60">Lokasi Anda</p>
                      <p className="text-sm font-black">Bandara Bizam (LOP)</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-2 pt-2">
                  <h3 className="text-lg font-black text-[#FDFBF7] tracking-tighter">Tumpangan Tersedia</h3>
                  <span className="text-[9px] font-black text-[#D3A376] uppercase tracking-widest bg-[#D3A376]/10 px-3 py-1 rounded-full border border-[#D3A376]/20">
                    Live
                  </span>
                </div>
                
                <div className="space-y-4">
                  {SHUTTLE_ROUTES.map(route => (
                    <motion.div
                      key={route.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => { setSelectedRoute(route); setStep(2); }}
                      className="bg-[#FFE0B2]/5 p-5 rounded-[24px] border border-[#FFE0B2]/10 shadow-lg cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522] font-black text-xs">
                            {route.type === 'Avanza' ? 'AM' : 'BW'}
                          </div>
                          <div>
                            <p className="text-sm font-black text-white">{route.type === 'Avanza' ? 'Amaq Maman' : 'Bapak Wira'}</p>
                            <p className="text-[10px] text-[#D3A376] font-bold flex items-center">
                              <Car size={10} className="mr-1" /> {route.type}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-[#D3A376]">{route.price}</p>
                          <p className="text-[9px] text-[#D7CCC8]/60 uppercase tracking-widest">Per Kursi</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 mb-4 bg-black/20 p-3 rounded-xl border border-white/5">
                        <span className="text-xs font-bold text-white">{route.from}</span>
                        <ArrowRight size={14} className="text-[#D3A376]" />
                        <span className="text-xs font-bold text-[#D3A376]">{route.to}</span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#D7CCC8]/60 font-black uppercase tracking-widest">
                        <div className="flex items-center">
                          <Clock size={12} className="mr-1 text-[#D3A376]" />
                          Berangkat: {route.time.split(',')[0]}
                        </div>
                        <div className="flex items-center">
                          <Users size={12} className="mr-1 text-[#D3A376]" />
                          Sisa 3 Kursi
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] p-8 rounded-[32px] text-[#FDFBF7] shadow-2xl relative overflow-hidden border border-[#D3A376]/20">
                  <h2 className="text-2xl font-black mb-2 tracking-tighter">Pemberdayaan Lokal</h2>
                  <p className="text-[#D7CCC8]/80 text-xs font-medium leading-relaxed">
                    Punya kursi kosong saat kembali ke Sembalun? Daftarkan perjalanan Anda, bantu traveler, dan dapatkan penghasilan tambahan.
                  </p>
                </div>

                <div className="bg-[#FFE0B2]/5 p-6 rounded-[24px] border border-[#FFE0B2]/10 space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest mb-2 block">Titik Keberangkatan</label>
                    <input type="text" placeholder="Contoh: Bandara Bizam" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D3A376]/50" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest mb-2 block">Tujuan</label>
                    <input type="text" value="Sembalun" disabled className="w-full bg-black/40 border border-white/5 rounded-xl p-4 text-sm text-white/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest mb-2 block">Jam Berangkat</label>
                      <input type="time" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D3A376]/50" />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest mb-2 block">Kursi Kosong</label>
                      <input type="number" min="1" max="6" placeholder="3" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D3A376]/50" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest mb-2 block">Harga Per Kursi (Rp)</label>
                    <input type="number" placeholder="50000" className="w-full bg-black/20 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#D3A376]/50" />
                  </div>

                  <button className="w-full mt-4 bg-[#D3A376] text-[#3E2522] py-4 rounded-xl text-sm font-black shadow-lg active:scale-95 transition-transform flex items-center justify-center">
                    <PlusCircle size={18} className="mr-2" /> Posting Perjalanan
                  </button>
                </div>
              </motion.div>
            )}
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
            <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] rounded-[32px] p-8 border border-[#D3A376]/20 shadow-2xl mb-6 text-center">
              <h2 className="text-2xl font-black text-[#FDFBF7] mb-1 tracking-tighter">Pilih Kursi</h2>
              <p className="text-[#D7CCC8]/60 text-xs font-bold">{selectedRoute.from} - {selectedRoute.to}</p>

              {/* Seat Map (Car Layout) */}
              <div className="max-w-[180px] mx-auto grid grid-cols-2 gap-4 mt-8 mb-8">
                {/* Driver Seat */}
                <div className="col-start-2 w-16 h-16 bg-black/20 rounded-2xl flex items-center justify-center border border-white/5">
                  <div className="text-[10px] font-black text-[#D7CCC8]/40 uppercase">Sopir</div>
                </div>
                
                {seats.map(seat => (
                  <button
                    key={seat}
                    disabled={occupiedSeats.includes(seat)}
                    onClick={() => handleSeatClick(seat)}
                    className={`w-16 h-16 rounded-2xl text-sm font-black transition-all duration-300 flex items-center justify-center relative
                      ${occupiedSeats.includes(seat) ? 'bg-black/40 text-white/10 cursor-not-allowed border border-white/5' : 
                        selectedSeats.includes(seat) ? 'bg-[#D3A376] text-[#3E2522] shadow-lg scale-105' : 
                        'bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 text-[#D7CCC8]/60 hover:border-[#D3A376]/50'}
                    `}
                  >
                    {seat}
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="flex justify-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-black/40 border border-white/5 rounded-full" />
                  <span className="text-[9px] font-black text-[#D7CCC8]/40 uppercase tracking-widest">Terisi</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-full" />
                  <span className="text-[9px] font-black text-[#D7CCC8]/60 uppercase tracking-widest">Kosong</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#D3A376] rounded-full" />
                  <span className="text-[9px] font-black text-[#D3A376] uppercase tracking-widest">Pilihan</span>
                </div>
              </div>
            </div>

            <div className="bg-[#FFE0B2]/5 p-6 rounded-[24px] border border-[#FFE0B2]/10 shadow-lg mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black text-[#D7CCC8]/60 uppercase tracking-widest">Total Kursi</span>
                <span className="text-sm font-black text-[#FDFBF7]">{selectedSeats.length} Kursi</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#D7CCC8]/60 uppercase tracking-widest">Patungan</span>
                <div className="text-right">
                  <span className="text-xl font-black text-[#D3A376]">Rp {(selectedSeats.length * parseInt(selectedRoute.price.replace(/\D/g,''))).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              disabled={selectedSeats.length === 0}
              onClick={handleBooking}
              className={`w-full py-4 rounded-xl font-black text-sm transition-all flex items-center justify-center space-x-2
                ${selectedSeats.length > 0 
                  ? 'bg-[#D3A376] text-[#3E2522] shadow-lg active:scale-95' 
                  : 'bg-[#FFE0B2]/5 text-[#D7CCC8]/20 cursor-not-allowed border border-[#FFE0B2]/10'}
              `}
            >
              <span>Konfirmasi Nebeng</span>
              <ArrowRight size={18} />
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
            <div className="relative mb-8">
              <motion.div 
                animate={{ scale: [1, 1.1, 1], rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-4 border-[#D3A376]/10 rounded-full" 
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-24 h-24 border-4 border-[#D3A376] border-t-transparent rounded-full" 
              />
              <CheckCircle2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D3A376]" size={32} />
            </div>
            <h2 className="text-2xl font-black text-[#FDFBF7] mb-3 tracking-tighter">Menghubungi Driver</h2>
            <p className="text-[#D7CCC8]/60 text-sm font-medium max-w-xs">Mohon tunggu, kami sedang mengonfirmasi kursi Anda dengan pengemudi lokal...</p>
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
              className="bg-[#2D1B19] w-full max-w-md h-[70vh] rounded-[32px] flex flex-col overflow-hidden border border-[#D3A376]/20 shadow-2xl"
            >
              {/* Chat Header */}
              <div className="p-6 bg-[#3E2522] border-b border-[#FFE0B2]/10 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-[#D3A376] rounded-full flex items-center justify-center shadow-lg">
                      <Car size={20} className="text-[#3E2522]" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#3E2522] rounded-full" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#FDFBF7]">Amaq Maman</h3>
                    <p className="text-[9px] text-green-400 font-black uppercase tracking-widest">Driver Lokal</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 bg-[#FFE0B2]/5 text-[#D3A376] rounded-full border border-[#FFE0B2]/10">
                    <Phone size={16} />
                  </button>
                  <button onClick={() => setShowChat(false)} className="p-2 bg-[#FFE0B2]/5 text-[#FDFBF7] rounded-full border border-[#FFE0B2]/10">
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                {chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] p-4 rounded-[20px] shadow-lg relative ${
                      msg.sender === 'me' 
                        ? 'bg-[#D3A376] text-[#3E2522] rounded-tr-none' 
                        : 'bg-[#FFE0B2]/5 text-[#FDFBF7] border border-[#FFE0B2]/10 rounded-tl-none'
                    }`}>
                      <p className="text-xs font-bold leading-relaxed">{msg.text}</p>
                      <span className={`text-[8px] font-black uppercase tracking-widest mt-1 block opacity-50 ${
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
              <div className="p-4 bg-black/20 border-t border-[#FFE0B2]/10">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="Ketik pesan..."
                    className="flex-1 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-xl px-4 text-sm text-[#FDFBF7] placeholder:text-[#D7CCC8]/30 focus:outline-none focus:border-[#D3A376]/50"
                  />
                  <button
                    onClick={handleSendChat}
                    className="w-12 h-12 bg-[#D3A376] text-[#3E2522] rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
