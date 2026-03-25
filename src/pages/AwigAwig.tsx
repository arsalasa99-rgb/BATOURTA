import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ShieldCheck, AlertTriangle, BookOpen, Scale, Handshake, Info, Mountain, Home, Leaf, MessageCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';

const SCENARIOS = [
  {
    id: 'alam',
    title: 'Menjelajah Alam',
    icon: Mountain,
    desc: 'Aturan saat mendaki Rinjani atau ke bukit.',
    rules: [
      'Dilarang membuang sampah sembarangan di area pendakian.',
      'Dilarang merusak flora dan fauna endemik Rinjani.',
      'Wajib membawa turun kembali sampah logistik.'
    ],
    sanction: 'Denda Rp 500.000 dan larangan mendaki selama 2 tahun.'
  },
  {
    id: 'desa',
    title: 'Masuk Desa Adat',
    icon: Home,
    desc: 'Etika saat mengunjungi pemukiman warga.',
    rules: [
      'Wajib berpakaian sopan (menutupi bahu dan lutut).',
      'Meminta izin sebelum memotret warga atau rumah adat.',
      'Menjaga ketenangan saat waktu ibadah berlangsung.'
    ],
    sanction: 'Teguran keras dari tetua adat dan denda pembersihan kampung.'
  },
  {
    id: 'sosial',
    title: 'Interaksi Sosial',
    icon: Handshake,
    desc: 'Norma bergaul dengan masyarakat lokal.',
    rules: [
      'Menghormati privasi warga setempat.',
      'Dilarang membawa atau mengonsumsi minuman keras di area publik.',
      'Menjaga tutur kata dan kesopanan.'
    ],
    sanction: 'Denda adat (denda uang atau hewan ternak) sesuai keputusan Majelis Krama.'
  }
];

export default function AwigAwig() {
  const navigate = useNavigate();
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [showAI, setShowAI] = useState(false);

  return (
    <PageWrapper className="pb-24 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#2D1B19]/90 backdrop-blur-xl border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between shadow-lg">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </button>
        <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Awig-Awig Digital</h1>
        <button 
          onClick={() => setShowAI(true)}
          className="p-2 bg-[#D3A376]/20 text-[#D3A376] rounded-full border border-[#D3A376]/30 hover:bg-[#D3A376] hover:text-[#3E2522] transition-colors"
        >
          <MessageCircle size={20} />
        </button>
      </div>

      {/* Hero Section */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] p-8 rounded-[32px] text-[#FDFBF7] shadow-2xl relative overflow-hidden border border-[#D3A376]/20">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D3A376]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="w-14 h-14 bg-gradient-to-br from-[#D3A376] to-[#B8860B] rounded-2xl flex items-center justify-center mb-6 shadow-xl">
              <Scale size={28} className="text-[#3E2522]" />
            </div>
            <h2 className="text-2xl font-black mb-2 tracking-tighter leading-tight">Pahami Aturan Lokal</h2>
            <p className="text-[#D7CCC8]/80 text-xs font-medium leading-relaxed max-w-[250px]">
              Pilih aktivitas Anda untuk mengetahui etika dan hukum adat (Awig-Awig) yang berlaku di Sembalun.
            </p>
          </div>
          <BookOpen className="absolute -right-8 -bottom-8 text-[#FDFBF7]/5 w-48 h-48 rotate-12" />
        </div>
      </div>

      {/* Interactive Scenarios */}
      <div className="px-6 space-y-4">
        <h3 className="text-[10px] font-black text-[#D3A376] uppercase tracking-[0.3em] mb-4">Apa rencana Anda hari ini?</h3>
        
        <div className="grid grid-cols-1 gap-4">
          {SCENARIOS.map((scenario) => {
            const Icon = scenario.icon;
            const isActive = activeScenario === scenario.id;
            
            return (
              <motion.div 
                key={scenario.id}
                layout
                onClick={() => setActiveScenario(isActive ? null : scenario.id)}
                className={`rounded-[24px] border cursor-pointer overflow-hidden transition-colors ${
                  isActive 
                    ? 'bg-[#3E2522] border-[#D3A376]/40 shadow-lg shadow-[#D3A376]/10' 
                    : 'bg-[#FFE0B2]/5 border-[#FFE0B2]/10 hover:bg-[#FFE0B2]/10'
                }`}
              >
                <div className="p-5 flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    isActive ? 'bg-[#D3A376] text-[#3E2522]' : 'bg-[#2D1B19] text-[#D3A376] border border-[#D3A376]/20'
                  }`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-black text-base ${isActive ? 'text-white' : 'text-[#FDFBF7]'}`}>{scenario.title}</h4>
                    <p className="text-[#D7CCC8]/60 text-xs mt-0.5">{scenario.desc}</p>
                  </div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-[#FFE0B2]/10"
                    >
                      <div className="p-5 space-y-4 bg-black/20">
                        <ul className="space-y-3">
                          {scenario.rules.map((rule, idx) => (
                            <li key={idx} className="flex items-start space-x-3 text-sm text-[#D7CCC8]">
                              <ShieldCheck size={16} className="text-[#D3A376] mt-0.5 flex-shrink-0" />
                              <span className="leading-relaxed">{rule}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="mt-4 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start space-x-3">
                          <AlertTriangle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-[9px] font-black text-red-400 uppercase tracking-widest mb-1">Sanksi Adat</p>
                            <p className="text-xs text-red-200 font-bold leading-relaxed">{scenario.sanction}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* AI Assistant Modal for Awig-Awig */}
      <AnimatePresence>
        {showAI && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-end justify-center p-4"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-[#2D1B19] w-full max-w-md rounded-3xl border border-[#D3A376]/20 shadow-2xl overflow-hidden flex flex-col h-[60vh]"
            >
              <div className="p-4 bg-[#3E2522] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522]">
                    <MessageCircle size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">Tanya Tetua AI</h3>
                    <p className="text-[9px] text-[#D3A376] uppercase tracking-widest">Asisten Hukum Adat</p>
                  </div>
                </div>
                <button onClick={() => setShowAI(false)} className="p-2 text-white/50 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 rounded-tl-none max-w-[85%]">
                  <p className="text-sm text-white leading-relaxed">
                    Tabik, selamat datang. Ada yang ingin Anda tanyakan mengenai aturan adat atau pantangan di Sembalun?
                  </p>
                </div>
                
                {/* Suggested Questions */}
                <div className="space-y-2 pt-4">
                  <button className="w-full text-left p-3 rounded-xl border border-[#D3A376]/30 text-[#D3A376] text-xs font-bold hover:bg-[#D3A376]/10 transition-colors">
                    "Bolehkah saya menerbangkan drone di Desa Adat?"
                  </button>
                  <button className="w-full text-left p-3 rounded-xl border border-[#D3A376]/30 text-[#D3A376] text-xs font-bold hover:bg-[#D3A376]/10 transition-colors">
                    "Apa pakaian yang pantas untuk melihat ritual?"
                  </button>
                </div>
              </div>
              
              <div className="p-4 border-t border-white/10 bg-black/20">
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    placeholder="Ketik pertanyaan Anda..." 
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-[#D3A376]/50"
                  />
                  <button className="w-12 h-12 bg-[#D3A376] rounded-xl flex items-center justify-center text-[#3E2522]">
                    <MessageCircle size={20} />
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
