import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { Play, Heart, Share2, ArrowLeft, ShoppingBag, Clock, BookOpen, ChevronRight, Bookmark, MessageCircle, Sparkles, Star, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { STORIES, PRODUCTS } from '../constants';

export default function Storytelling() {
  const navigate = useNavigate();
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const scrollRef = useRef(null);

  const categories = ['Semua', 'Legenda', 'Sejarah', 'Budaya', 'Misteri'];

  const handleBuyNow = (productId: number) => {
    navigate(`/product/product/${productId}`);
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#0F0A09] min-h-screen">
      {/* Immersive Header */}
      <header className="sticky top-0 z-50 bg-[#0F0A09]/80 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="p-2 text-[#D3A376] hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-white tracking-tighter uppercase italic flex items-center">
              Batourta <Sparkles size={16} className="ml-1 text-[#D3A376]" />
            </h1>
            <p className="text-[8px] font-bold text-[#D7CCC8]/40 uppercase tracking-[0.2em]">Sembalun Digital Stories</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-[#D7CCC8]/60 hover:text-[#D3A376] transition-colors">
            <Bookmark size={20} />
          </button>
          <button className="w-10 h-10 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522] shadow-lg shadow-[#D3A376]/20">
            <Star size={20} fill="currentColor" />
          </button>
        </div>
      </header>

      {/* Category Pills */}
      <div className="flex space-x-3 px-4 py-6 overflow-x-auto no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-xs font-black transition-all whitespace-nowrap border ${
              activeCategory === cat 
                ? 'bg-[#D3A376] text-[#3E2522] border-[#D3A376] shadow-lg shadow-[#D3A376]/20' 
                : 'bg-white/5 text-[#D7CCC8]/60 border-white/5 hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-10">
        {/* Featured Story - Cinematic Style */}
        <motion.div variants={fadeInUp} initial="hidden" animate="show">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[10px] font-black text-[#D3A376] uppercase tracking-[0.3em] flex items-center">
              <div className="w-8 h-[1px] bg-[#D3A376] mr-3" />
              Cerita Utama Hari Ini
            </h2>
          </div>
          
          <AnimatedCard 
            onClick={() => setSelectedStory(STORIES[0])}
            className="relative h-[500px] rounded-[48px] overflow-hidden cursor-pointer group shadow-2xl border border-white/5"
          >
            <img 
              src={STORIES[0].image} 
              alt={STORIES[0].title} 
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A09] via-[#0F0A09]/40 to-transparent" />
            
            {/* Top Badge */}
            <div className="absolute top-6 left-6 flex items-center space-x-2">
              <div className="bg-red-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
                Trending #1
              </div>
              <div className="bg-black/40 backdrop-blur-md text-white/80 text-[8px] font-bold px-3 py-1 rounded-full border border-white/10">
                8 Menit Baca
              </div>
            </div>

            <div className="absolute bottom-10 left-8 right-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-[#D3A376] text-[10px] font-black uppercase tracking-widest">Sejarah & Legenda</span>
                </div>
                <h2 className="text-4xl font-black text-white leading-[1.1] mb-6 group-hover:text-[#D3A376] transition-colors tracking-tighter">
                  {STORIES[0].title}
                </h2>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#D3A376] to-[#B8860B] p-[1px]">
                      <div className="w-full h-full bg-[#0F0A09] rounded-2xl flex items-center justify-center text-xs font-black text-[#D3A376]">
                        {STORIES[0].author[0]}
                      </div>
                    </div>
                    <div>
                      <p className="text-white text-xs font-black">{STORIES[0].author}</p>
                      <p className="text-[#D7CCC8]/40 text-[9px] font-bold uppercase tracking-widest">Penulis Utama</p>
                    </div>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522] shadow-xl shadow-[#D3A376]/30"
                  >
                    <Play size={24} fill="currentColor" />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </AnimatedCard>
        </motion.div>

        {/* Story Grid - Modern Netflix Style */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-[#D3A376] uppercase tracking-[0.3em] flex items-center">
              <div className="w-8 h-[1px] bg-[#D3A376] mr-3" />
              Cerita Terbaru
            </h3>
            <button className="text-[#D7CCC8]/40 text-[10px] font-black uppercase tracking-widest flex items-center hover:text-[#D3A376] transition-colors">
              Lihat Semua <ChevronRight size={14} className="ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {STORIES.slice(1).map((story, idx) => (
              <AnimatedCard 
                key={story.id} 
                onClick={() => setSelectedStory(story)}
                className="flex items-center space-x-5 bg-white/5 border border-white/5 p-5 rounded-[40px] cursor-pointer group hover:bg-white/10 transition-all relative overflow-hidden"
              >
                {/* Decorative background number */}
                <div className="absolute -right-4 -bottom-8 text-white/5 text-8xl font-black italic select-none">
                  0{idx + 2}
                </div>

                <div className="w-28 h-28 rounded-[28px] overflow-hidden flex-shrink-0 relative shadow-xl">
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye size={20} className="text-white" />
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#D3A376] text-[9px] font-black uppercase tracking-widest">Legenda</span>
                    <div className="flex items-center text-[#D7CCC8]/40 text-[9px] font-bold">
                      <Clock size={10} className="mr-1" /> 5m
                    </div>
                  </div>
                  <h4 className="text-white font-black text-base line-clamp-2 leading-tight group-hover:text-[#D3A376] transition-colors tracking-tight">
                    {story.title}
                  </h4>
                  <div className="flex items-center space-x-4 mt-3">
                    <div className="flex items-center space-x-1 text-[#D7CCC8]/40">
                      <Heart size={12} className="group-hover:text-red-500 transition-colors" />
                      <span className="text-[10px] font-bold">1.2k</span>
                    </div>
                    <div className="flex items-center space-x-1 text-[#D7CCC8]/40">
                      <MessageCircle size={12} className="group-hover:text-blue-400 transition-colors" />
                      <span className="text-[10px] font-bold">48</span>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Story Detail Modal - Full Immersive */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div 
            initial={{ y: '100%' }} 
            animate={{ y: 0 }} 
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#0F0A09] overflow-y-auto no-scrollbar"
          >
            <div className="relative min-h-screen">
              {/* Hero Image Header */}
              <div className="h-[60vh] relative">
                <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A09] via-[#0F0A09]/20 to-transparent" />
                
                {/* Floating Controls */}
                <div className="absolute top-8 left-6 right-6 flex justify-between items-center">
                  <button 
                    onClick={() => setSelectedStory(null)}
                    className="w-12 h-12 bg-black/40 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white border border-white/10 active:scale-90 transition-all"
                  >
                    <ArrowLeft size={24} />
                  </button>
                  <div className="flex space-x-3">
                    <button className="w-12 h-12 bg-black/40 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white border border-white/10">
                      <Heart size={22} />
                    </button>
                    <button className="w-12 h-12 bg-black/40 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white border border-white/10">
                      <Share2 size={22} />
                    </button>
                  </div>
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-12 left-8 right-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="bg-[#D3A376] text-[#3E2522] text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                      Sejarah & Budaya
                    </span>
                    <span className="text-white/60 text-xs font-bold flex items-center">
                      <Clock size={16} className="mr-2" /> 5 Menit Baca
                    </span>
                  </div>
                  <h1 className="text-4xl font-black text-white leading-tight tracking-tighter">{selectedStory.title}</h1>
                </div>
              </div>
              
              <div className="px-8 -mt-8 relative z-10">
                <div className="bg-[#0F0A09] rounded-t-[48px] p-8 border-t border-white/5">
                  <div className="flex items-center justify-between border-b border-white/5 pb-8 mb-10">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D3A376] to-[#B8860B] flex items-center justify-center text-2xl font-black text-[#3E2522] shadow-lg">
                        {selectedStory.author[0]}
                      </div>
                      <div>
                        <p className="text-white text-base font-black">{selectedStory.author}</p>
                        <p className="text-[#D7CCC8]/40 text-[10px] font-bold uppercase tracking-[0.2em]">{selectedStory.date}</p>
                      </div>
                    </div>
                    <button className="px-6 py-2.5 bg-white/5 rounded-full text-[10px] font-black text-[#D3A376] border border-[#D3A376]/20 uppercase tracking-widest">
                      Ikuti
                    </button>
                  </div>

                  <div className="space-y-8 text-[#D7CCC8]/90 text-xl leading-relaxed mb-16 font-serif italic">
                    {selectedStory.content.split('\n\n').map((para: string, i: number) => (
                      <motion.p 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  {/* Related Product Link - Modern Card */}
                  {selectedStory.relatedProductId && (
                    <div className="bg-gradient-to-br from-[#D3A376]/10 to-transparent border border-[#D3A376]/20 p-8 rounded-[48px] mb-16 flex flex-col sm:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-5">
                        <ShoppingBag size={120} />
                      </div>
                      
                      <div className="flex items-center space-x-6 mb-6 sm:mb-0 relative z-10">
                        <div className="w-20 h-20 bg-[#D3A376] rounded-3xl flex items-center justify-center text-[#3E2522] shadow-2xl shadow-[#D3A376]/40">
                          <ShoppingBag size={40} />
                        </div>
                        <div>
                          <p className="text-[#D3A376] text-[10px] font-black uppercase tracking-[0.3em] mb-2">Rekomendasi Produk</p>
                          <h4 className="text-white font-black text-lg tracking-tight">
                            {PRODUCTS.find(p => p.id === selectedStory.relatedProductId)?.title || "Produk Pilihan Sembalun"}
                          </h4>
                          <p className="text-[#D7CCC8]/40 text-xs font-bold mt-1">Tersedia di Marketplace</p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => handleBuyNow(selectedStory.relatedProductId)}
                        className="w-full sm:w-auto bg-[#D3A376] text-[#3E2522] px-10 py-4 rounded-2xl text-sm font-black shadow-2xl shadow-[#D3A376]/20 active:scale-95 transition-transform uppercase tracking-widest relative z-10"
                      >
                        Beli Sekarang
                      </button>
                    </div>
                  )}

                  {/* Comments Section Simulation */}
                  <div className="space-y-6">
                    <h3 className="text-sm font-black text-white uppercase tracking-widest">Komentar (48)</h3>
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex-shrink-0" />
                      <div className="flex-1 bg-white/5 rounded-2xl p-4 border border-white/5">
                        <p className="text-[#D7CCC8]/40 text-xs italic">Tulis komentar Anda...</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-32" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
