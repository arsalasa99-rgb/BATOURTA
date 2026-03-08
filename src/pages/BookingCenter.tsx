import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Star, Calendar, Users, ChevronRight, ShieldCheck, ArrowLeft, Filter, MessageCircle, Ticket, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { ACCOMMODATIONS, GUIDES, RENTALS, PACKAGES } from '../constants';

export default function BookingCenter() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Akomodasi' | 'Guide' | 'Sewa' | 'Paket'>('Akomodasi');
  const [showAwigAwig, setShowAwigAwig] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const tabs = [
    { id: 'Akomodasi', label: 'Akomodasi', data: ACCOMMODATIONS, type: 'accommodation', icon: MapPin },
    { id: 'Guide', label: 'Guide & Porter', data: GUIDES, type: 'guide', icon: Users },
    { id: 'Sewa', label: 'Sewa Alat', data: RENTALS, type: 'rental', icon: Calendar },
    { id: 'Paket', label: 'Paket Wisata', data: PACKAGES, type: 'package', icon: Star },
  ];

  const currentTab = tabs.find(t => t.id === activeTab)!;

  const handleBook = (item: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedItem(item);
    setShowAwigAwig(true);
  };

  const confirmBooking = () => {
    setShowAwigAwig(false);
    // Simulation of Traveloka's "Review Your Booking" page before checkout
    navigate('/checkout', { 
      state: { 
        product: selectedItem, 
        quantity: 1, 
        type: currentTab.type,
        isBooking: true 
      } 
    });
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Modern Traveloka-style Header */}
      <header className="sticky top-0 z-50 bg-[#2D1B19] text-[#FDFBF7] shadow-lg border-b border-[#FFE0B2]/10">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate(-1)} className="p-1 hover:bg-white/10 rounded-full transition-colors text-[#D3A376]">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-lg font-bold leading-tight">Booking Center</h1>
              <p className="text-[10px] text-[#D7CCC8]/60 uppercase tracking-widest">Sembalun, Lombok Timur</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate('/notifications')} className="relative p-2 hover:bg-white/10 rounded-full transition-colors text-[#D3A376]">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#2D1B19]"></span>
            </button>
            <button onClick={() => navigate('/simulation', { state: { message: "Fitur Pesan sedang disiapkan" } })} className="p-2 hover:bg-white/10 rounded-full transition-colors text-[#D3A376]">
              <MessageCircle size={20} />
            </button>
          </div>
        </div>

        {/* Traveloka-style Search Bar */}
        <div className="px-4 pb-4">
          <div className="bg-[#FFE0B2]/5 rounded-xl p-1 flex items-center shadow-inner border border-[#FFE0B2]/10">
            <div className="flex-1 flex items-center px-3 py-2 border-r border-[#FFE0B2]/10">
              <Search size={18} className="text-[#D7CCC8]/40 mr-2" />
              <input 
                type="text" 
                placeholder={`Cari ${activeTab.toLowerCase()}...`} 
                className="w-full bg-transparent text-sm text-[#FDFBF7] focus:outline-none placeholder:text-[#D7CCC8]/40"
              />
            </div>
            <button className="px-4 text-[#D3A376]">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Modern Tabs */}
        <div className="flex bg-[#FFE0B2]/5 backdrop-blur-sm overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex flex-col items-center py-3 px-4 min-w-[100px] relative transition-all ${activeTab === tab.id ? 'text-[#D3A376]' : 'text-[#D7CCC8]/40'}`}
            >
              <tab.icon size={18} className="mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#D3A376] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Traveloka-style Quick Actions */}
      <div className="p-4 grid grid-cols-2 gap-3">
        <button 
          onClick={() => navigate('/simulation', { 
            state: { 
              title: 'E-Tiket & Voucher',
              mode: 'booking_detail',
              data: {
                title: 'Rinjani Lodge Sembalun',
                loc: 'Sembalun Lawang',
                price: 'Rp 1.700.000',
                img: 'https://th.bing.com/th/id/OIP.z979e2VNSNqwavod06ACKAHaE8?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
              }
            } 
          })}
          className="bg-[#FFE0B2]/5 p-3 rounded-xl border border-[#FFE0B2]/10 shadow-sm flex items-center space-x-3"
        >
          <div className="w-10 h-10 bg-[#D3A376]/10 rounded-full flex items-center justify-center text-[#D3A376]">
            <Ticket size={20} />
          </div>
          <div className="text-left">
            <p className="text-[10px] text-[#D7CCC8]/40 font-medium uppercase tracking-tighter">Pesanan Saya</p>
            <p className="text-xs font-bold text-[#FDFBF7]">E-Tiket & Voucher</p>
          </div>
        </button>
        <button 
          onClick={() => navigate('/simulation', { 
            state: { 
              title: 'Pusat Bantuan',
              message: 'Tim dukungan BATOURTA siap membantu Anda 24/7. Silakan hubungi kami melalui WhatsApp atau Telepon Darurat jika ada kendala dalam pemesanan.',
              type: 'shield'
            } 
          })}
          className="bg-[#FFE0B2]/5 p-3 rounded-xl border border-[#FFE0B2]/10 shadow-sm flex items-center space-x-3"
        >
          <div className="w-10 h-10 bg-[#D3A376]/10 rounded-full flex items-center justify-center text-[#D3A376]">
            <ShieldCheck size={20} />
          </div>
          <div className="text-left">
            <p className="text-[10px] text-[#D7CCC8]/40 font-medium uppercase tracking-tighter">Bantuan</p>
            <p className="text-xs font-bold text-[#FDFBF7]">Pusat Bantuan</p>
          </div>
        </button>
      </div>

      {/* Listings Section */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-[#FDFBF7]">Rekomendasi Terbaik</h2>
          <button className="text-[10px] font-bold text-[#D3A376] uppercase tracking-widest">Lihat Semua</button>
        </div>
        
        <div className="space-y-4">
          {currentTab.data.map((item) => (
            <AnimatedCard 
              key={item.id}
              onClick={() => navigate(`/product/${currentTab.type}/${item.id}`)}
              className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="relative h-44">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-[#D3A376] text-[#3E2522] text-[10px] font-bold px-2 py-1 rounded-lg shadow-lg">
                  {currentTab.label}
                </div>
                <div className="absolute bottom-3 right-3 bg-[#2D1B19]/80 backdrop-blur-md px-2 py-1 rounded-lg flex items-center space-x-1 shadow-sm border border-[#FFE0B2]/10">
                  <Star size={10} className="text-[#D3A376]" fill="currentColor" />
                  <span className="text-[10px] font-bold text-[#FDFBF7]">{item.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-[#FDFBF7] font-bold text-base line-clamp-1">{item.title}</h3>
                    <div className="flex items-center text-[#D7CCC8]/60 text-[10px] mt-1">
                      <MapPin size={12} className="mr-1 text-[#D3A376]" />
                      {item.loc}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-4">
                  {(item as any).facilities?.slice(0, 3).map((f: string) => (
                    <span key={f} className="text-[8px] bg-[#FFE0B2]/5 text-[#D7CCC8]/60 px-2 py-1 rounded-md border border-[#FFE0B2]/10">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#FFE0B2]/10">
                  <div>
                    <p className="text-[9px] text-[#D7CCC8]/40">Mulai dari</p>
                    <p className="text-[#D3A376] font-bold text-lg">{item.price}</p>
                  </div>
                  <button 
                    onClick={(e) => handleBook(item, e)}
                    className="bg-[#D3A376] text-[#3E2522] px-6 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-[#D3A376]/10 active:scale-95 transition-transform"
                  >
                    Pilih
                  </button>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>

      {/* Awig-Awig Modal (Traveloka-style Agreement) */}
      <AnimatePresence>
        {showAwigAwig && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAwigAwig(false)}
              className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 z-[70] bg-[#2D1B19] rounded-t-[32px] p-6 shadow-2xl max-w-md mx-auto border-t border-[#D3A376]/20"
            >
              <div className="w-12 h-1.5 bg-[#FFE0B2]/10 rounded-full mx-auto mb-6" />
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-[#D3A376]/10 rounded-2xl flex items-center justify-center text-[#D3A376]">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#FDFBF7]">Digital Awig-Awig</h2>
                  <p className="text-xs text-[#D7CCC8]/60">Persetujuan Etika & Budaya</p>
                </div>
              </div>
              
              <div className="bg-[#FFE0B2]/5 rounded-2xl p-4 mb-8 border border-[#FFE0B2]/10">
                <p className="text-[#D7CCC8] text-xs leading-relaxed">
                  Dengan melanjutkan pemesanan, Anda setuju untuk mematuhi aturan adat (Awig-Awig) Sembalun: 
                  <span className="block mt-2 font-medium text-[#FDFBF7]">• Menjaga kebersihan & tidak membuang sampah</span>
                  <span className="block mt-1 font-medium text-[#FDFBF7]">• Menghormati norma & budaya lokal Sasak</span>
                  <span className="block mt-1 font-medium text-[#FDFBF7]">• Tidak merusak flora & fauna di kawasan Rinjani</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowAwigAwig(false)}
                  className="h-12 rounded-xl border border-[#FFE0B2]/10 text-[#D7CCC8]/40 font-bold text-sm"
                >
                  Batal
                </button>
                <button 
                  onClick={confirmBooking}
                  className="h-12 rounded-xl bg-[#D3A376] text-[#3E2522] font-bold text-sm shadow-lg shadow-[#D3A376]/10"
                >
                  Setuju & Lanjut
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
