import { motion } from 'motion/react';
import { Leaf, Award, TrendingUp, Sprout, Trash2, Bike, Gift } from 'lucide-react';
import { PageWrapper, AnimatedCard, AnimatedButton, staggerContainer, fadeInUp, AliveIcon } from '../components/ui/Motion';

export default function Green() {
  return (
    <PageWrapper className="pb-24 pt-6 px-6 min-h-screen bg-gradient-to-br from-[#2D1B19] to-[#3E2522]">
      <motion.header 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        className="mb-6"
      >
        <h1 className="text-2xl font-bold text-[#FDFBF7] mb-1">Green Footprint</h1>
        <p className="text-[#D7CCC8] text-sm">Mainkan gamifikasi konservasi Sembalun.</p>
      </motion.header>

      {/* Score Card */}
      <AnimatedCard 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-3xl p-6 text-white shadow-xl shadow-emerald-900/20 mb-8 relative overflow-hidden border border-emerald-500/20"
        enableGlare={true}
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-0 right-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl -mr-10 -mt-10" 
        />
        
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div>
            <p className="text-emerald-100 text-sm font-medium">Total Green Points</p>
            <h2 className="text-4xl font-bold mt-1 text-[#FDFBF7]">1,250</h2>
          </div>
          <div className="bg-emerald-500/20 backdrop-blur-md p-2 rounded-xl border border-emerald-500/30">
            <AliveIcon icon={Leaf} className="text-emerald-400 w-6 h-6" />
          </div>
        </div>

        <div className="space-y-4 relative z-10">
          <div>
            <div className="flex justify-between text-xs font-medium text-emerald-100 mb-1">
              <span>Level: Eco Warrior</span>
              <span>75% to Next Level</span>
            </div>
            <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-emerald-500 rounded-full" 
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 bg-emerald-800/30 p-2 rounded-lg border border-emerald-500/20">
             <Gift size={14} className="text-emerald-400" />
             <p className="text-xs text-emerald-100">Reward: Diskon 10% di Rinjani Lodge</p>
          </div>
        </div>
      </AnimatedCard>

      {/* Actions */}
      <motion.h3 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.2 }}
        className="text-lg font-bold text-[#FDFBF7] mb-4"
      >
        Misi Konservasi
      </motion.h3>
      
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-4 mb-8"
      >
        {[
          { title: "Tanam Pohon", points: "+500 Poin", icon: Sprout, color: "text-green-400" },
          { title: "Clean Up Rinjani", points: "+300 Poin", icon: Trash2, color: "text-blue-400" },
          { title: "Sewa Sepeda", points: "+100 Poin", icon: Bike, color: "text-orange-400" },
          { title: "Donasi Lingkungan", points: "+200 Poin", icon: Leaf, color: "text-emerald-400" },
        ].map((mission, idx) => (
          <AnimatedButton
            key={idx}
            variants={fadeInUp}
            className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center space-y-2 bg-[#FFE0B2]/5 backdrop-blur-md border border-[#FFE0B2]/10 hover:bg-[#FFE0B2]/10"
          >
            <div className={`text-3xl mb-1 p-3 rounded-full bg-[#FFE0B2]/5 ${mission.color}`}>
               <mission.icon size={24} />
            </div>
            <h4 className="font-bold text-[#FDFBF7] text-sm">{mission.title}</h4>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">{mission.points}</span>
          </AnimatedButton>
        ))}
      </motion.div>

      {/* Impact Stats */}
      <motion.h3 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.3 }}
        className="text-lg font-bold text-[#FDFBF7] mb-4"
      >
        Dampak Nyata
      </motion.h3>
      
      <AnimatedCard 
        variants={fadeInUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.4 }}
        className="glass-card p-5 rounded-2xl space-y-4 bg-[#FFE0B2]/5 backdrop-blur-md border border-[#FFE0B2]/10"
        enableGlare={true}
      >
        <div className="flex items-center justify-between border-b border-[#FFE0B2]/10 pb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shadow-sm border border-blue-500/30">
              <AliveIcon icon={TrendingUp} className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#FDFBF7]">Jejak Karbon</p>
              <p className="text-xs text-[#D7CCC8]">Dikurangi dari aktivitasmu</p>
            </div>
          </div>
          <span className="font-bold text-[#FDFBF7]">12.5 kg</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 shadow-sm border border-amber-500/30">
              <AliveIcon icon={Award} className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#FDFBF7]">Donasi Konservasi</p>
              <p className="text-xs text-[#D7CCC8]">Tersalurkan ke desa</p>
            </div>
          </div>
          <span className="font-bold text-[#FDFBF7]">Rp 50k</span>
        </div>
      </AnimatedCard>
    </PageWrapper>
  );
}
