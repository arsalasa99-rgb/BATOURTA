import { useState, useEffect } from 'react';
import { motion, useScroll } from 'motion/react';
import { Search, ShoppingCart, MessageCircle, Bell, Bed, Mountain, ShoppingBag, Car, Newspaper, Calendar, BookOpen, Gift, Zap, Heart, Play, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedCard } from '../components/ui/Motion';
import { PRODUCTS } from '../constants';

export default function Home() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const [activeTab, setActiveTab] = useState<'explore' | 'bestseller'>('explore');

  // Header Background Animation
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsHeaderSolid(latest > 50);
    });
  }, [scrollY]);

  // 1. Hero Banners
  const banners = [
    { id: 1, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop", title: "Promo Kopi Sembalun", subtitle: "Diskon 50% Hari Ini" },
    { id: 2, image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop", title: "MotoGP Mandalika", subtitle: "Paket Extend Trip Hemat" },
    { id: 3, image: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=800&auto=format&fit=crop", title: "Waspada Cuaca", subtitle: "Cek Info Terkini di Warta" },
  ];

  // 2. Main Menu Grid (8 Icons)
  const menuIcons = [
    { icon: Bed, label: "Booking", color: "text-orange-400", bg: "bg-orange-500/20", path: "/booking-center" },
    { icon: ShoppingBag, label: "Oleh-Oleh", color: "text-rose-400", bg: "bg-rose-500/20", path: "/marketplace" },
    { icon: BookOpen, label: "Cerita", color: "text-[#D3A376]", bg: "bg-[#D3A376]/20", path: "/storytelling" },
    { icon: Newspaper, label: "Warta", color: "text-yellow-400", bg: "bg-yellow-500/20", path: "/warta" },
    { icon: Calendar, label: "Event", color: "text-purple-400", bg: "bg-purple-500/20", path: "/event-calendar" },
    { icon: Car, label: "Transport", color: "text-blue-400", bg: "bg-blue-500/20", path: "/transport" },
    { icon: ShieldCheck, label: "Etika", color: "text-teal-400", bg: "bg-teal-500/20", path: "/awig-awig" },
    { icon: Zap, label: "AI Asisten", color: "text-red-400", bg: "bg-red-500/20", path: "/ai-assistant" },
  ];

  // 3. Flash Sale Items
  const flashSaleItems = PRODUCTS.slice(0, 6);

  // 4. Feed Content (Expanded to at least 20 items)
  const feedItems = [
    ...PRODUCTS.map(p => ({ ...p, type: 'product' })),
    { id: 101, type: 'video', title: "Rahasia Kopi Sembalun", user: "Pak Budi", likes: "1.2k", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=400&auto=format&fit=crop" },
    { id: 102, type: 'video', title: "Ritual Panen Raya", user: "Adat Sembalun", likes: "2.5k", image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=400&auto=format&fit=crop" },
    { id: 103, type: 'video', title: "Sunrise Bukit Selong", user: "Traveler", likes: "5k", image: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=400&auto=format&fit=crop" },
  ];

  const handleSimulate = (title: string, message: string, type: string = 'info') => {
    navigate('/simulation', { state: { title, message, type } });
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      
      {/* 1. Top Header Bar (Sticky) */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${isHeaderSolid ? 'bg-[#2D1B19]/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}
      >
        <div className="flex items-center space-x-3 max-w-md mx-auto">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-[#D7CCC8]" size={16} />
            <input 
              type="text" 
              placeholder="Cari Homestay, Kopi, atau Pemandu..." 
              className={`w-full h-9 pl-10 pr-4 rounded-lg text-xs focus:outline-none transition-colors ${isHeaderSolid ? 'bg-[#FFE0B2]/10 text-[#FDFBF7] placeholder-[#D7CCC8]/60' : 'bg-white/90 text-[#3E2522] placeholder-[#3E2522]/60'}`}
            />
          </div>
          
          {/* Icons */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => navigate('/cart')}
              className={`relative ${isHeaderSolid ? 'text-[#D7CCC8]' : 'text-white'}`}
            >
              <ShoppingCart size={22} />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] flex items-center justify-center text-white border border-[#2D1B19]">2</span>
            </button>
            <button 
              onClick={() => handleSimulate('Pesan Masuk', 'Fitur chat dengan warga lokal akan segera hadir untuk memudahkan komunikasi Anda.', 'info')}
              className={`${isHeaderSolid ? 'text-[#D7CCC8]' : 'text-white'}`}
            >
              <MessageCircle size={22} />
            </button>
            <button 
              onClick={() => navigate('/notifications')}
              className={`relative ${isHeaderSolid ? 'text-[#D7CCC8]' : 'text-white'}`}
            >
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border border-[#2D1B19]"></span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* 2. Hero Banner Section (Carousel) */}
      <div className="relative h-64 w-full overflow-hidden">
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar h-full">
          {banners.map((banner) => (
            <div key={banner.id} className="min-w-full h-full snap-center relative">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B19] via-transparent to-black/30" />
              <div className="absolute bottom-6 left-4 right-4">
                <h2 className="text-2xl font-bold text-[#FDFBF7] drop-shadow-md">{banner.title}</h2>
                <p className="text-[#D7CCC8] text-sm drop-shadow-sm">{banner.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Dots Indicator */}
        <div className="absolute bottom-8 right-4 flex space-x-1.5">
          {banners.map((_, idx) => (
            <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-[#D3A376]' : 'bg-white/50'}`} />
          ))}
        </div>
      </div>

      {/* 3. Main Menu Grid (8 Icons) */}
      <div className="px-4 -mt-4 relative z-10">
        <div className="bg-[#FFE0B2]/5 backdrop-blur-xl border border-[#FFE0B2]/10 rounded-2xl p-4 shadow-xl">
          <div className="grid grid-cols-4 gap-y-4 gap-x-2">
            {menuIcons.map((item, idx) => (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center space-y-1.5"
              >
                <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center border border-white/5`}>
                  <item.icon size={20} className={item.color} />
                </div>
                <span className="text-[10px] text-[#D7CCC8] text-center leading-tight h-6 flex items-center justify-center w-full">{item.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Floating/Ticker Alert */}
      <div className="mt-4 px-4">
        <div className="bg-[#D3A376]/10 border border-[#D3A376]/20 rounded-lg py-2 px-3 flex items-center overflow-hidden cursor-pointer" onClick={() => navigate('/warta')}>
          <ShieldCheck size={16} className="text-[#D3A376] mr-2 flex-shrink-0" />
          <div className="whitespace-nowrap overflow-hidden flex-1">
            <motion.p 
              animate={{ x: ["100%", "-100%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="text-xs text-[#D7CCC8] font-medium"
            >
              🟢 Status Jalur Pendakian Rinjani: BUKA. Cuaca: Cerah Berawan. Suhu: 22°C. Waspada kabut sore hari.
            </motion.p>
          </div>
        </div>
      </div>

      {/* 5. Flash Sale / Rekomendasi */}
      <div className="mt-6 px-4">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-[#FDFBF7] italic">FLASH SALE</h3>
            <div className="flex space-x-1 text-xs font-bold text-[#3E2522]">
              <span className="bg-[#D3A376] px-1.5 py-0.5 rounded">02</span>
              <span className="text-[#D3A376]">:</span>
              <span className="bg-[#D3A376] px-1.5 py-0.5 rounded">15</span>
              <span className="text-[#D3A376]">:</span>
              <span className="bg-[#D3A376] px-1.5 py-0.5 rounded">40</span>
            </div>
          </div>
          <button onClick={() => navigate('/marketplace')} className="text-xs text-[#D3A376]">Lihat Semua</button>
        </div>
        
        <div className="flex overflow-x-auto space-x-3 pb-2 no-scrollbar">
          {flashSaleItems.map((item) => (
            <AnimatedCard 
              key={item.id}
              onClick={() => navigate(`/product/product/${item.id}`)}
              className="min-w-[140px] bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-32">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                  <Zap size={10} className="inline mr-0.5" />
                  SALE
                </div>
              </div>
              <div className="p-2">
                <h4 className="text-[#FDFBF7] text-xs font-medium line-clamp-1">{item.title}</h4>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-[#D3A376] text-sm font-bold">{item.price}</p>
                  <p className="text-[#D7CCC8]/50 text-[10px] line-through">{item.originalPrice}</p>
                </div>
                <div className="mt-2 w-full h-1.5 bg-[#FFE0B2]/10 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500" style={{ width: '70%' }} />
                </div>
                <p className="text-[9px] text-[#D7CCC8] mt-0.5">Terjual {item.sold}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>

      {/* 6. Sembalun Feed / Discovery Area */}
      <div className="mt-6">
        {/* Sticky Tabs */}
        <div className="sticky top-[60px] z-40 bg-[#2D1B19]/95 backdrop-blur-sm border-b border-[#FFE0B2]/10 px-4 flex space-x-6">
          <button 
            onClick={() => setActiveTab('explore')}
            className={`py-3 text-sm font-bold relative ${activeTab === 'explore' ? 'text-[#D3A376]' : 'text-[#D7CCC8]/60'}`}
          >
            Eksplorasi
            {activeTab === 'explore' && <motion.div layoutId="feedTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D3A376]" />}
          </button>
          <button 
            onClick={() => setActiveTab('bestseller')}
            className={`py-3 text-sm font-bold relative ${activeTab === 'bestseller' ? 'text-[#D3A376]' : 'text-[#D7CCC8]/60'}`}
          >
            Terlaris
            {activeTab === 'bestseller' && <motion.div layoutId="feedTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D3A376]" />}
          </button>
        </div>

        {/* Feed Grid */}
        <div className="p-2 grid grid-cols-2 gap-2">
          {feedItems.map((item: any) => (
            <div 
              key={item.id} 
              onClick={() => item.type === 'video' ? navigate('/video') : navigate(`/product/product/${item.id}`)}
              className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-xl overflow-hidden break-inside-avoid mb-2 cursor-pointer"
            >
              <div className="relative">
                <img src={item.image || item.img} alt={item.title} className="w-full h-32 object-cover" />
                {item.type === 'video' && (
                  <div className="absolute top-2 right-2 bg-black/50 p-1 rounded-full">
                    <Play size={12} className="text-white" fill="currentColor" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h4 className="text-[#FDFBF7] text-xs font-medium line-clamp-2 leading-relaxed h-8">{item.title}</h4>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-4 h-4 rounded-full bg-[#D3A376] overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${item.user || 'admin'}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] text-[#D7CCC8] truncate max-w-[60px]">{item.user || 'Lokal'}</span>
                  </div>
                  <div className="flex items-center space-x-0.5 text-[#D7CCC8]">
                    <Heart size={10} />
                    <span className="text-[10px]">{item.likes || '100+'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* Infinite Scroll Loader Placeholder */}
          <div className="col-span-2 py-4 flex justify-center">
            <div className="w-6 h-6 border-2 border-[#D3A376] border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>

      {/* Spacer for Bottom Nav */}
      <div className="h-20" />
    </PageWrapper>
  );
}
