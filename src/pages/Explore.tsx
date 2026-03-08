import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Star, Clock, ChevronRight, BookOpen, Mountain, ShoppingBag, ArrowLeft, Filter, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { PACKAGES, RENTALS, STORIES } from '../constants';

export default function Explore() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Paket' | 'Sewa' | 'Cerita'>('Paket');

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Modern Header */}
      <header className="sticky top-0 z-50 bg-[#2D1B19]/80 backdrop-blur-md border-b border-[#FFE0B2]/10">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate(-1)} className="text-[#FDFBF7] hover:bg-[#FFE0B2]/10 p-2 rounded-full transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-[#FDFBF7]">Eksplorasi Sembalun</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-[#FFE0B2]/5 flex items-center justify-center text-[#D3A376] border border-[#FFE0B2]/10">
            <Filter size={20} />
          </button>
        </div>

        {/* Modern Tabs */}
        <div className="flex px-4">
          {[
            { id: 'Paket', label: 'Paket Wisata', icon: Mountain },
            { id: 'Sewa', label: 'Sewa Alat', icon: ShoppingBag },
            { id: 'Cerita', label: 'Cerita Rakyat', icon: BookOpen },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex flex-col items-center py-3 relative transition-colors ${activeTab === tab.id ? 'text-[#D3A376]' : 'text-[#D7CCC8]/40'}`}
            >
              <tab.icon size={18} className="mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="exploreTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D3A376]" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'Paket' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#D3A376] to-[#A67C52] p-6 rounded-3xl text-[#3E2522] relative overflow-hidden shadow-xl">
              <Sparkles className="absolute top-2 right-2 opacity-20" size={48} />
              <h2 className="text-xl font-bold mb-2">Paket Liburan Hemat</h2>
              <p className="text-[#3E2522]/80 text-xs mb-4">Nikmati keindahan Sembalun dengan paket lengkap mulai dari penginapan hingga guide profesional.</p>
              <button className="bg-[#3E2522] text-[#FDFBF7] px-4 py-2 rounded-xl text-xs font-bold">Lihat Promo</button>
            </div>
            
            <div className="grid gap-4">
              {PACKAGES.map((pkg) => (
                <AnimatedCard 
                  key={pkg.id}
                  onClick={() => navigate(`/product/package/${pkg.id}`)}
                  className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="relative h-56">
                    <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-[#2D1B19]/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm border border-[#FFE0B2]/10">
                      <Star size={12} className="text-[#D3A376]" fill="currentColor" />
                      <span className="text-xs font-bold text-[#FDFBF7]">{pkg.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-[#2D1B19]/60 backdrop-blur-md p-3 rounded-2xl border border-[#FFE0B2]/10">
                        <h3 className="text-[#FDFBF7] font-bold text-lg leading-tight">{pkg.title}</h3>
                        <div className="flex items-center text-[#D7CCC8]/80 text-[10px] mt-1">
                          <MapPin size={12} className="mr-1 text-[#D3A376]" />
                          {pkg.loc}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-[#D7CCC8]/40">Harga mulai dari</p>
                      <p className="text-[#D3A376] font-bold text-lg">{pkg.price}</p>
                    </div>
                    <button className="bg-[#D3A376] text-[#3E2522] px-6 py-2.5 rounded-xl text-xs font-bold shadow-lg">
                      Detail
                    </button>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Sewa' && (
          <div className="grid grid-cols-2 gap-4">
            {RENTALS.map((item) => (
              <AnimatedCard 
                key={item.id}
                onClick={() => navigate(`/product/rental/${item.id}`)}
                className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="relative h-40">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <h3 className="text-[#FDFBF7] text-xs font-bold line-clamp-1 mb-1">{item.title}</h3>
                  <p className="text-[#D3A376] font-bold text-sm mb-2">{item.price}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-[#D7CCC8]/40 text-[10px]">
                      <Star size={10} className="text-[#D3A376] mr-0.5" fill="currentColor" />
                      {item.rating}
                    </div>
                    <button className="bg-[#FFE0B2]/10 text-[#D3A376] px-3 py-1 rounded-lg text-[10px] font-bold border border-[#FFE0B2]/10">Sewa</button>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}

        {activeTab === 'Cerita' && (
          <div className="space-y-4">
            {STORIES.map((story) => (
              <AnimatedCard 
                key={story.id}
                onClick={() => navigate(`/product/story/${story.id}`)}
                className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl overflow-hidden flex h-36 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="w-36 h-full relative">
                  <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#2D1B19]" />
                </div>
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[#FDFBF7] text-sm font-bold line-clamp-2 leading-snug">{story.title}</h3>
                    <p className="text-[#D7CCC8]/60 text-[10px] mt-1 line-clamp-2 leading-relaxed">{story.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-[#D7CCC8]/40">
                    <div className="flex items-center">
                      <Clock size={10} className="mr-1" />
                      <span>{story.date}</span>
                    </div>
                    <span className="font-bold text-[#D3A376]">Baca Selengkapnya</span>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
