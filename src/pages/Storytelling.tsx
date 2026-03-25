import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { Play, Heart, Share2, ArrowLeft, ArrowRight, ShoppingBag, Clock, BookOpen, ChevronRight, Bookmark, MessageCircle, Sparkles, Star, Eye, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';

const STORY_PILLARS = [
  { id: 'origin', label: 'The Origin Stories' },
  { id: 'behind', label: 'Behind the Product' },
  { id: 'ritual', label: 'Edukasi Ritual & Tradisi' }
];

const STORIES_DATA = [
  {
    id: 1,
    pillar: 'origin',
    title: 'Jejak Kopi Pertama di Kaki Rinjani',
    author: 'Amaq Sembalun',
    date: '12 Mar 2026',
    readTime: '8 Menit',
    image: 'https://picsum.photos/seed/coffee/800/1200',
    content: 'Kopi Sembalun bukan sekadar minuman, ia adalah saksi bisu letusan Rinjani masa lampau. Tanah vulkanik yang subur memberikan karakter rasa yang tak bisa ditemukan di tempat lain.\n\nMenurut tetua adat, bibit kopi pertama dibawa oleh pedagang Arab yang singgah di Lombok, namun tanah Sembalun-lah yang menyempurnakan rasanya. Setiap biji kopi dipetik dengan doa, dijemur di bawah matahari pegunungan yang hangat, dan disangrai menggunakan kayu bakar pilihan.\n\nFilosofi hidup masyarakat Sasak—"tindih" (konsisten) dan "merang" (harga diri)—tercermin dalam cara mereka merawat kebun kopi. Tidak ada pupuk kimia, hanya kompos alami dari sisa panen dan kotoran ternak.',
    relatedProductId: 1,
    tags: ['Sejarah', 'Kopi', 'Alam']
  },
  {
    id: 2,
    pillar: 'behind',
    title: 'Tangan Renta Penenun Kain Tenun Pringgasela',
    author: 'Inaq Mawar',
    date: '10 Mar 2026',
    readTime: '5 Menit',
    image: 'https://picsum.photos/seed/weaving/800/1200',
    content: 'Di balik setiap helai kain tenun yang Anda beli di Marketplace Batourta, ada cerita tentang kesabaran dan dedikasi. Inaq Mawar (65) telah menenun sejak usia 12 tahun.\n\n"Setiap motif punya makna," ujarnya sambil merapikan benang. Motif \'Subahnale\' misalnya, dinamakan demikian karena keindahannya membuat siapa saja yang melihat akan mengucap tasbih.\n\nPewarna yang digunakan 100% alami. Warna cokelat dari kulit kayu mahoni, biru dari daun tarum, dan kuning dari kunyit. Proses pembuatannya bisa memakan waktu hingga satu bulan untuk satu lembar kain. Membeli kain ini bukan sekadar transaksi, melainkan upaya merawat tradisi yang hampir punah.',
    relatedProductId: 3,
    tags: ['Kriya', 'Pemberdayaan', 'Tradisi']
  },
  {
    id: 3,
    pillar: 'ritual',
    title: 'Ngayu-Ayu: Syukuran Panen dan Penolak Bala',
    author: 'Lalu Budayawan',
    date: '08 Mar 2026',
    readTime: '10 Menit',
    image: 'https://picsum.photos/seed/ritual/800/1200',
    content: 'Ritual Ngayu-Ayu diadakan setiap tiga tahun sekali di Sembalun Bumbung. Ini bukan sekadar festival wisata, melainkan ritual sakral untuk mensyukuri hasil bumi dan menolak bala.\n\nWisatawan seringkali hanya datang untuk mengambil foto tanpa memahami esensinya. Saat ritual berlangsung, masyarakat mengumpulkan air dari 7 mata air berbeda di lereng Rinjani. Air ini kemudian didoakan dan dipercikkan ke lahan pertanian.\n\nSebagai pengunjung, Anda diharapkan mengenakan pakaian sopan (minimal menutupi lutut dan bahu), tidak berbicara kasar, dan tidak melintas di depan pemangku adat saat prosesi berlangsung. Memahami hal ini akan mengubah kunjungan Anda dari sekadar turis menjadi tamu yang dihormati.',
    relatedProductId: null,
    tags: ['Ritual', 'Edukasi', 'Adat']
  }
];

export default function Storytelling() {
  const navigate = useNavigate();
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [activePillar, setActivePillar] = useState('origin');

  const filteredStories = STORIES_DATA.filter(story => story.pillar === activePillar);
  const featuredStory = filteredStories[0];
  const otherStories = filteredStories.slice(1);

  const handleBuyNow = (productId: number) => {
    navigate(`/product/product/${productId}`);
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#0F0A09] min-h-screen font-sans">
      {/* Immersive Header */}
      <header className="sticky top-0 z-50 bg-[#0F0A09]/90 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="p-2 text-[#D3A376] hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black text-white tracking-tighter uppercase italic flex items-center">
              Batourta <Sparkles size={16} className="ml-1 text-[#D3A376]" />
            </h1>
            <p className="text-[8px] font-bold text-[#D7CCC8]/40 uppercase tracking-[0.2em]">Digital Stories</p>
          </div>
        </div>
        <button className="w-10 h-10 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522] shadow-lg shadow-[#D3A376]/20">
          <Bookmark size={18} fill="currentColor" />
        </button>
      </header>

      {/* Pillar Selection - Editorial Style */}
      <div className="px-6 py-8">
        <h2 className="text-3xl font-black text-white tracking-tighter leading-tight mb-6 font-serif">
          Jelajahi <br/><span className="text-[#D3A376] italic">Ruh Sembalun</span>
        </h2>
        <div className="flex flex-col space-y-3">
          {STORY_PILLARS.map(pillar => (
            <button
              key={pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                activePillar === pillar.id 
                  ? 'bg-gradient-to-r from-[#D3A376]/20 to-transparent border-[#D3A376] shadow-lg shadow-[#D3A376]/10' 
                  : 'bg-white/5 border-white/5 hover:border-white/20'
              }`}
            >
              <span className={`text-sm font-black tracking-wide ${activePillar === pillar.id ? 'text-[#D3A376]' : 'text-[#D7CCC8]/60'}`}>
                {pillar.label}
              </span>
              {activePillar === pillar.id && <ChevronRight size={18} className="text-[#D3A376]" />}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 space-y-10">
        {/* Featured Story - Magazine Cover Style */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activePillar}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {featuredStory && (
              <AnimatedCard 
                onClick={() => setSelectedStory(featuredStory)}
                className="relative h-[480px] rounded-[32px] overflow-hidden cursor-pointer group shadow-2xl border border-white/10"
              >
                <img 
                  src={featuredStory.image} 
                  alt={featuredStory.title} 
                  className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A09] via-[#0F0A09]/50 to-transparent" />
                
                <div className="absolute top-6 left-6">
                  <div className="bg-black/40 backdrop-blur-md text-white/90 text-[9px] font-black px-4 py-1.5 rounded-full border border-white/20 uppercase tracking-widest">
                    Sorotan Utama
                  </div>
                </div>

                <div className="absolute bottom-8 left-6 right-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock size={12} className="text-[#D3A376]" />
                    <span className="text-[#D3A376] text-[10px] font-black uppercase tracking-widest">{featuredStory.readTime} Baca</span>
                  </div>
                  <h2 className="text-3xl font-black text-white leading-[1.1] mb-4 group-hover:text-[#D3A376] transition-colors tracking-tighter font-serif">
                    {featuredStory.title}
                  </h2>
                  <p className="text-[#D7CCC8]/70 text-xs line-clamp-2 mb-4 leading-relaxed">
                    {featuredStory.content.substring(0, 100)}...
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#D3A376] flex items-center justify-center text-[#3E2522] font-black text-xs">
                        {featuredStory.author[0]}
                      </div>
                      <span className="text-white text-xs font-bold">{featuredStory.author}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-[#D7CCC8]/50 text-[10px] uppercase tracking-widest font-black">
                      <span>Baca</span>
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            )}

            {/* Other Stories List */}
            {otherStories.length > 0 && (
              <div className="mt-8 space-y-4">
                <h3 className="text-[10px] font-black text-[#D7CCC8]/40 uppercase tracking-[0.3em] mb-4">Cerita Lainnya</h3>
                {otherStories.map((story) => (
                  <AnimatedCard 
                    key={story.id} 
                    onClick={() => setSelectedStory(story)}
                    className="flex items-center space-x-4 bg-transparent border-b border-white/5 pb-4 cursor-pointer group"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                      <img 
                        src={story.image} 
                        alt={story.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center text-[#D3A376] text-[9px] font-black uppercase tracking-widest mb-1">
                        <Clock size={10} className="mr-1" /> {story.readTime}
                      </div>
                      <h4 className="text-white font-bold text-sm leading-tight group-hover:text-[#D3A376] transition-colors font-serif mb-2">
                        {story.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        {story.tags.map(tag => (
                          <span key={tag} className="text-[8px] text-[#D7CCC8]/40 border border-white/10 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Story Detail Modal - Full Immersive */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div 
            initial={{ opacity: 0, y: '100%' }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#0F0A09] overflow-y-auto no-scrollbar"
          >
            <div className="relative min-h-screen">
              {/* Hero Image Header */}
              <div className="h-[55vh] relative">
                <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A09] via-[#0F0A09]/40 to-transparent" />
                
                {/* Floating Controls */}
                <div className="absolute top-8 left-6 right-6 flex justify-between items-center">
                  <button 
                    onClick={() => setSelectedStory(null)}
                    className="w-10 h-10 bg-black/40 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/10 active:scale-90 transition-all"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="flex space-x-3">
                    <button className="w-10 h-10 bg-black/40 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/10">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="px-6 -mt-20 relative z-10">
                <div className="bg-[#0F0A09] rounded-t-[32px] pt-8 pb-20">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="bg-[#D3A376]/10 text-[#D3A376] border border-[#D3A376]/20 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                      {STORY_PILLARS.find(p => p.id === selectedStory.pillar)?.label}
                    </span>
                    <span className="text-white/40 text-[10px] font-bold flex items-center">
                      <Clock size={12} className="mr-1" /> {selectedStory.readTime}
                    </span>
                  </div>
                  
                  <h1 className="text-3xl font-black text-white leading-tight tracking-tighter font-serif mb-6">
                    {selectedStory.title}
                  </h1>

                  <div className="flex items-center space-x-3 border-y border-white/5 py-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-[#D3A376] flex items-center justify-center text-lg font-black text-[#3E2522]">
                      {selectedStory.author[0]}
                    </div>
                    <div>
                      <p className="text-white text-sm font-bold">{selectedStory.author}</p>
                      <p className="text-[#D7CCC8]/40 text-[9px] uppercase tracking-[0.2em]">{selectedStory.date}</p>
                    </div>
                  </div>

                  <div className="space-y-6 text-[#D7CCC8]/90 text-base leading-relaxed font-serif">
                    {selectedStory.content.split('\n\n').map((para: string, i: number) => (
                      <p key={i} className="first-letter:text-5xl first-letter:font-black first-letter:text-[#D3A376] first-letter:mr-2 first-letter:float-left">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Related Product Link - Behind the Product */}
                  {selectedStory.relatedProductId && (
                    <div className="mt-12 bg-gradient-to-br from-[#2D1B19] to-[#0F0A09] border border-[#D3A376]/20 p-6 rounded-[24px] shadow-2xl relative overflow-hidden">
                      <div className="absolute -right-4 -top-4 opacity-5">
                        <ShoppingBag size={100} />
                      </div>
                      
                      <div className="relative z-10">
                        <p className="text-[#D3A376] text-[9px] font-black uppercase tracking-[0.3em] mb-1">Dukung Pengrajin Lokal</p>
                        <h4 className="text-white font-bold text-lg mb-4">
                          {PRODUCTS.find(p => p.id === selectedStory.relatedProductId)?.title || "Produk Terkait"}
                        </h4>
                        
                        <button 
                          onClick={() => handleBuyNow(selectedStory.relatedProductId)}
                          className="w-full bg-[#D3A376] text-[#3E2522] py-3 rounded-xl text-xs font-black shadow-lg active:scale-95 transition-transform uppercase tracking-widest flex items-center justify-center"
                        >
                          <ShoppingBag size={16} className="mr-2" /> Beli di Marketplace
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Educational Note for Rituals */}
                  {selectedStory.pillar === 'ritual' && (
                    <div className="mt-12 bg-emerald-900/20 border border-emerald-500/20 p-6 rounded-[24px] flex items-start space-x-4">
                      <Info size={24} className="text-emerald-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="text-emerald-500 font-bold text-sm mb-2">Panduan Etika Wisatawan</h4>
                        <p className="text-emerald-100/70 text-xs leading-relaxed">
                          Saat menghadiri ritual adat, mohon jaga kesopanan, gunakan pakaian tertutup, dan minta izin sebelum mengambil foto/video. Mari hormati tradisi lokal.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
