import { motion } from 'motion/react';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { Search, MapPin, Star, Filter, ShieldCheck, Info } from 'lucide-react';

export default function Book() {
  const categories = ['Homestay', 'Guide', 'Porter', 'Sewa Alat'];
  
  const listings = [
    {
      id: 1,
      title: "Rinjani Lodge",
      type: "Homestay",
      price: "Rp 450.000",
      rating: 4.8,
      location: "Sembalun Lawang",
      image: "https://th.bing.com/th/id/OIP.z979e2VNSNqwavod06ACKAHaE8?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      verified: true
    },
    {
      id: 2,
      title: "Pak Budi",
      type: "Guide Senior",
      price: "Rp 300.000/hari",
      rating: 4.9,
      location: "Sembalun Bumbung",
      image: "https://radarlombok.co.id/wp-content/uploads/2023/05/GUIDE.jpg",
      verified: true
    },
    {
      id: 3,
      title: "Porter Team A",
      type: "Porter Group",
      price: "Rp 250.000/hari",
      rating: 4.7,
      location: "Basecamp Sembalun",
      image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiKNjXKGEE3S_rahlzq3xqNFTTyvDcHWD5xDYW73CILWSpNR_CuVH7zyPh3vEvdckqAjy30OM0CgZyCIOo-D6KiS9_mgGC_RBtrX2ONJ-ZKOvE86puiD6xpg2PH6Yg0Rhk1R_ae6j2I50s/s1600/IMG_0343.JPG",
      verified: true
    }
  ];

  return (
    <PageWrapper className="pb-32 pt-6 px-6 space-y-6 bg-gradient-to-br from-[#2D1B19] to-[#3E2522] min-h-screen">
      {/* Header */}
      <motion.div 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        className="space-y-2"
      >
        <h1 className="text-2xl font-bold text-[#FDFBF7]">Booking Terpusat</h1>
        <p className="text-[#D7CCC8] text-sm">Akomodasi & Partner Lokal Terverifikasi.</p>
      </motion.div>

      {/* Regulation Banner */}
      <motion.div 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        className="bg-[#D3A376]/10 border border-[#D3A376]/30 p-4 rounded-2xl flex items-start space-x-3"
      >
        <Info className="text-[#D3A376] flex-shrink-0 mt-0.5" size={20} />
        <div>
          <h3 className="text-[#D3A376] font-bold text-sm">Dukung Warga Lokal</h3>
          <p className="text-[#D7CCC8] text-xs mt-1 leading-relaxed">
            Sesuai regulasi desa, pendaki jalur Sembalun diwajibkan menginap minimal 1 malam di homestay lokal & menggunakan guide lokal resmi.
          </p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-4 top-3.5 text-[#D7CCC8]/50" size={20} />
        <input
          type="text"
          placeholder="Cari homestay, guide, porter..."
          className="w-full h-12 pl-12 pr-12 rounded-2xl bg-[#FFE0B2]/10 backdrop-blur-md border border-[#FFE0B2]/10 focus:outline-none focus:border-[#D3A376]/50 text-[#FDFBF7] placeholder:text-[#D7CCC8]/50"
        />
        <div className="absolute right-4 top-3.5 text-[#D3A376]">
          <Filter size={20} />
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar"
      >
        {categories.map((cat, idx) => (
          <motion.button
            key={idx}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${idx === 0 ? 'bg-[#D3A376] text-[#3E2522]' : 'bg-[#FFE0B2]/10 text-[#D7CCC8] border border-[#FFE0B2]/10'}`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Listings */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {listings.map((item) => (
          <AnimatedCard
            key={item.id}
            className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 backdrop-blur-md p-3 rounded-2xl flex space-x-4"
            enableGlare={true}
          >
            <div className="relative w-24 h-24 rounded-xl overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              {item.verified && (
                <div className="absolute bottom-0 left-0 right-0 bg-green-600/80 backdrop-blur-sm py-0.5 flex justify-center">
                  <ShieldCheck size={12} className="text-white" />
                </div>
              )}
            </div>
            
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] text-[#D3A376] uppercase tracking-wider font-bold">{item.type}</span>
                  <div className="flex items-center space-x-1">
                    <Star size={10} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-[#FDFBF7]">{item.rating}</span>
                  </div>
                </div>
                <h3 className="text-[#FDFBF7] font-bold text-lg leading-tight mt-1 flex items-center">
                  {item.title}
                  {item.verified && <ShieldCheck size={14} className="text-green-500 ml-1" />}
                </h3>
                <div className="flex items-center text-[#D7CCC8] text-xs mt-1">
                  <MapPin size={10} className="mr-1" />
                  {item.location}
                </div>
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="text-[#FDFBF7] font-bold">{item.price}</span>
                <button className="bg-[#D3A376] text-[#3E2522] text-xs font-bold px-3 py-1.5 rounded-lg">
                  Book
                </button>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </motion.div>
    </PageWrapper>
  );
}
