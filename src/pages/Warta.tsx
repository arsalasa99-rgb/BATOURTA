import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { CloudRain, AlertTriangle, CheckCircle, Info, MapPin, Wind, Thermometer, Newspaper, Search, Bell, Share2, Bookmark, ChevronRight, MessageSquare, ThumbsUp, ChevronLeft, User, Calendar, Clock, Eye, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NEWS_ITEMS } from '../constants';

export default function Warta() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Berita');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  const filteredNews = NEWS_ITEMS.filter(item => {
    const matchesTab = item.category === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const featuredNews = NEWS_ITEMS.find(item => item.category === 'Berita');

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* World-Class News Header */}
      <header className="sticky top-0 z-50 bg-[#2D1B19]/95 backdrop-blur-md border-b border-[#FFE0B2]/10">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate(-1)} className="p-2 text-[#FDFBF7] hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#D3A376] rounded-lg flex items-center justify-center text-[#3E2522] font-black text-xl">W</div>
              <h1 className="text-xl font-black text-[#FDFBF7] tracking-tighter uppercase">Warta Sembalun</h1>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 text-[#D7CCC8]/60 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 text-[#D7CCC8]/60 hover:bg-[#FFE0B2]/10 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#2D1B19]"></span>
            </button>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex px-4 overflow-x-auto no-scrollbar">
          {['Berita', 'Hoax Buster', 'Info Jalur', 'Opini'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-4 text-sm font-bold whitespace-nowrap relative transition-colors ${activeTab === tab ? 'text-[#D3A376]' : 'text-[#D7CCC8]/60'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="newsTab" className="absolute bottom-0 left-0 right-0 h-1 bg-[#D3A376] rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Breaking News Ticker */}
      <div className="bg-red-500/10 px-4 py-2 flex items-center space-x-3 overflow-hidden">
        <span className="bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase flex-shrink-0 animate-pulse">Breaking</span>
        <div className="flex-1 overflow-hidden">
          <motion.p 
            animate={{ x: [300, -600] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-[10px] text-red-400 font-medium whitespace-nowrap"
          >
            Musim Panen Stroberi Sembalun Tiba, Wisatawan Membeludak • Persiapan Rinjani 100 Mencapai 90% • Jalur Torean Ditutup Sementara • Festival Budaya Ngayu-Ayu Segera Digelar
          </motion.p>
        </div>
      </div>

      <div className="p-4">
        <AnimatePresence mode="wait">
          {activeTab === 'Berita' && (
            <motion.div key="berita" variants={staggerContainer} initial="hidden" animate="show" exit={{ opacity: 0 }} className="space-y-8">
              {/* Featured News */}
              {featuredNews && !searchQuery && (
                <div key={featuredNews.id} className="relative group cursor-pointer" onClick={() => setSelectedArticle(featuredNews)}>
                  <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-4 shadow-xl">
                    <img src={featuredNews.image} alt={featuredNews.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[#D3A376] text-[10px] font-black uppercase tracking-widest">{featuredNews.category}</span>
                    <h2 className="text-2xl font-black text-[#FDFBF7] leading-tight group-hover:text-[#D3A376] transition-colors">{featuredNews.title}</h2>
                    <p className="text-[#D7CCC8] text-sm line-clamp-2 leading-relaxed">{featuredNews.content}</p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center space-x-2 text-[10px] text-[#D7CCC8]/60">
                        <span className="font-bold text-[#D7CCC8]">{featuredNews.author}</span>
                        <span>•</span>
                        <span>{featuredNews.date}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-[#D7CCC8]/60">
                        <Share2 size={16} />
                        <Bookmark size={16} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Weather Widget */}
              <div className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-[32px] p-6 text-[#FDFBF7] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mb-1">Cuaca Sembalun</p>
                      <h3 className="text-3xl font-black">22°C</h3>
                    </div>
                    <CloudRain size={48} className="text-blue-400" />
                  </div>
                  <div className="grid grid-cols-3 gap-4 border-t border-[#FFE0B2]/10 pt-4">
                    <div className="text-center">
                      <Wind size={14} className="mx-auto mb-1 text-blue-400" />
                      <p className="text-[8px] text-[#D7CCC8]/60">Angin</p>
                      <p className="text-[10px] font-bold">12 km/h</p>
                    </div>
                    <div className="text-center">
                      <Thermometer size={14} className="mx-auto mb-1 text-blue-400" />
                      <p className="text-[8px] text-[#D7CCC8]/60">Kelembaban</p>
                      <p className="text-[10px] font-bold">84%</p>
                    </div>
                    <div className="text-center">
                      <MapPin size={14} className="mx-auto mb-1 text-blue-400" />
                      <p className="text-[8px] text-[#D7CCC8]/60">Lokasi</p>
                      <p className="text-[10px] font-bold">Lawang</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Standard News List */}
              <div className="space-y-6">
                <h3 className="text-xs font-black text-[#D7CCC8]/40 uppercase tracking-widest">Berita Terbaru</h3>
                {filteredNews.filter(item => item.id !== featuredNews?.id).map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedArticle(item)}
                    className="flex space-x-4 cursor-pointer group"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <span className="text-[#D3A376] text-[8px] font-black uppercase tracking-widest">{item.category}</span>
                        <h4 className="text-sm font-bold text-[#FDFBF7] line-clamp-2 leading-snug group-hover:text-[#D3A376] transition-colors">{item.title}</h4>
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-[#D7CCC8]/60">
                        <span>{item.date}</span>
                        <div className="flex items-center space-x-2">
                          <ThumbsUp size={10} />
                          <span>12</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Hoax Buster' && (
            <motion.div key="hoax" variants={staggerContainer} initial="hidden" animate="show" exit={{ opacity: 0 }} className="space-y-6">
              <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-[32px]">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertTriangle className="text-red-500" size={24} />
                  <h3 className="text-lg font-black text-red-400">Hoax Buster</h3>
                </div>
                <p className="text-xs text-red-400/80 leading-relaxed">Kami memverifikasi setiap informasi yang beredar di masyarakat Sembalun untuk memastikan Anda mendapatkan fakta yang akurat.</p>
              </div>

              {filteredNews.map((item) => (
                <AnimatedCard key={item.id} onClick={() => setSelectedArticle(item)} className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl overflow-hidden shadow-sm cursor-pointer">
                  <div className="relative h-40">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale opacity-30" />
                    <div className="absolute inset-0 bg-red-900/40 flex items-center justify-center">
                      <div className="bg-[#2D1B19]/90 backdrop-blur-md px-4 py-2 rounded-xl border-2 border-red-500 -rotate-12">
                        <span className="text-red-500 font-black text-xl tracking-tighter uppercase">HOAX</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#FDFBF7] font-bold text-base mb-4 leading-tight">{item.title}</h3>
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl relative">
                      <div className="absolute -top-3 left-4 bg-emerald-600 text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest">Fakta Resmi</div>
                      <p className="text-[#D7CCC8] text-xs leading-relaxed line-clamp-2">{item.fact}</p>
                      <div className="mt-3 pt-3 border-t border-[#FFE0B2]/10 flex items-center justify-between">
                        <span className="text-[9px] text-emerald-400 font-bold">Sumber: BTNGR</span>
                        <span className="text-[9px] text-[#D7CCC8]/40">{item.date}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 h-10 rounded-xl border border-[#FFE0B2]/10 text-[#D7CCC8]/60 text-[10px] font-bold flex items-center justify-center space-x-2">
                      <Share2 size={14} />
                      <span>Bagikan Fakta Ini</span>
                    </button>
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          )}

          {activeTab === 'Info Jalur' && (
            <motion.div key="jalur" variants={staggerContainer} initial="hidden" animate="show" exit={{ opacity: 0 }} className="space-y-6">
              {filteredNews.map((item) => (
                <AnimatedCard key={item.id} onClick={() => setSelectedArticle(item)} className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-[32px] p-6 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <span className="text-[#D3A376] text-[10px] font-black uppercase tracking-widest mb-1 block">Status Jalur</span>
                      <h3 className="text-xl font-black text-[#FDFBF7] mb-2">{item.title}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${item.title.includes('Ditutup') ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                          {item.title.includes('Ditutup') ? 'TERTUTUP' : 'TERBUKA'}
                        </span>
                        <span className="text-[#D7CCC8]/40 text-[10px]">{item.date}</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${item.title.includes('Ditutup') ? 'bg-red-600' : 'bg-emerald-600'}`}>
                      {item.title.includes('Ditutup') ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          )}

          {activeTab === 'Opini' && (
            <motion.div key="opini" variants={staggerContainer} initial="hidden" animate="show" exit={{ opacity: 0 }} className="space-y-6">
              {filteredNews.map((item) => (
                <AnimatedCard key={item.id} onClick={() => setSelectedArticle(item)} className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 cursor-pointer group">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#D3A376] flex items-center justify-center text-[#3E2522] font-black">
                      {item.author[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#FDFBF7]">{item.author}</p>
                      <p className="text-[10px] text-[#D7CCC8]/40">{item.date}</p>
                    </div>
                  </div>
                  <h3 className="text-lg font-black text-[#FDFBF7] leading-tight mb-3 group-hover:text-[#D3A376] transition-colors">{item.title}</h3>
                  <p className="text-[#D7CCC8]/60 text-xs line-clamp-3 leading-relaxed mb-4">{item.content}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#FFE0B2]/10">
                    <div className="flex items-center space-x-4 text-[#D7CCC8]/40">
                      <div className="flex items-center space-x-1">
                        <ThumbsUp size={14} />
                        <span className="text-[10px]">24</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageSquare size={14} />
                        <span className="text-[10px]">8</span>
                      </div>
                    </div>
                    <span className="text-[#D3A376] text-[10px] font-black uppercase tracking-widest flex items-center">
                      Baca Selengkapnya <ChevronRight size={12} className="ml-1" />
                    </span>
                  </div>
                </AnimatedCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#2D1B19] overflow-y-auto"
          >
            <div className="relative min-h-screen">
              {/* Hero Image */}
              <div className="h-[40vh] relative">
                <img src={selectedArticle.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B19] via-transparent to-black/30" />
                
                {/* Back Button */}
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-6 left-6 w-10 h-10 bg-[#2D1B19]/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10"
                >
                  <ArrowLeft size={20} />
                </button>

                {/* Actions */}
                <div className="absolute top-6 right-6 flex space-x-2">
                  <button className="w-10 h-10 bg-[#2D1B19]/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10">
                    <Bookmark size={18} />
                  </button>
                  <button className="w-10 h-10 bg-[#2D1B19]/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 -mt-12 relative z-10">
                <div className="bg-[#2D1B19] rounded-t-[40px] p-8 border-t border-x border-[#FFE0B2]/10">
                  <div className="flex items-center space-x-3 mb-6">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      selectedArticle.category === 'Hoax Buster' ? 'bg-red-500/20 text-red-400' : 
                      selectedArticle.category === 'Info Jalur' ? 'bg-blue-500/20 text-blue-400' : 
                      'bg-[#D3A376]/20 text-[#D3A376]'
                    }`}>
                      {selectedArticle.category}
                    </span>
                    <span className="text-[#D7CCC8]/40 text-xs font-bold flex items-center">
                      <Clock size={12} className="mr-1" /> 5 min read
                    </span>
                  </div>

                  <h1 className="text-2xl font-black text-[#FDFBF7] leading-tight mb-6">
                    {selectedArticle.title}
                  </h1>

                  <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-[#FFE0B2]/10">
                    <div className="w-12 h-12 rounded-2xl bg-[#D3A376] flex items-center justify-center text-lg font-black text-[#3E2522]">
                      {selectedArticle.author[0]}
                    </div>
                    <div>
                      <p className="text-sm font-black text-[#FDFBF7]">{selectedArticle.author}</p>
                      <p className="text-xs text-[#D7CCC8]/40 font-bold">{selectedArticle.date}</p>
                    </div>
                  </div>

                  {/* Hoax Buster Specific UI */}
                  {selectedArticle.category === 'Hoax Buster' && (
                    <div className="mb-8 p-6 bg-red-500/5 rounded-3xl border border-red-500/20">
                      <div className="flex items-center space-x-2 text-red-500 mb-3">
                        <AlertTriangle size={20} />
                        <span className="font-black text-sm uppercase tracking-widest">Status: HOAX</span>
                      </div>
                      <div className="bg-[#2D1B19] p-4 rounded-2xl border border-red-500/20">
                        <p className="text-[#FDFBF7] text-sm font-bold mb-1">Fakta Sebenarnya:</p>
                        <p className="text-[#D7CCC8]/70 text-sm leading-relaxed">{selectedArticle.fact}</p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    {selectedArticle.content.split('\n\n').map((paragraph: string, idx: number) => (
                      <p key={idx} className="text-[#D7CCC8]/80 text-base leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-12 pt-8 border-t border-[#FFE0B2]/10 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-2 text-[#D7CCC8]/60 hover:text-[#D3A376] transition-colors">
                        <ThumbsUp size={20} />
                        <span className="text-xs font-bold">Bermanfaat</span>
                      </button>
                      <button className="flex items-center space-x-2 text-[#D7CCC8]/60 hover:text-[#D3A376] transition-colors">
                        <MessageSquare size={20} />
                        <span className="text-xs font-bold">Komentar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-24" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
