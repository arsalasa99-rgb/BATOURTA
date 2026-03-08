import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ShieldCheck, AlertTriangle, BookOpen, Scale, Handshake, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';
import { AWIG_AWIG } from '../constants';

const AwigAwig = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper className="pb-24 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#2D1B19]/80 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between shadow-lg">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </button>
        <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Awig-Awig Digital Sembalun</h1>
        <div className="w-10" />
      </div>

      {/* Hero Section */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-[#3E2522] to-[#2D1B19] p-10 rounded-[50px] text-[#FDFBF7] shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative overflow-hidden border border-[#D3A376]/20">
          {/* Decorative light effect */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D3A376]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-gradient-to-br from-[#D3A376] to-[#B8860B] rounded-2xl flex items-center justify-center mb-8 shadow-xl">
              <ShieldCheck size={32} className="text-[#3E2522]" />
            </div>
            <h2 className="text-3xl font-black mb-3 tracking-tighter leading-tight">Hukum Adat & Etika Sasak Sembalun</h2>
            <p className="text-[#D7CCC8]/80 text-sm font-medium leading-relaxed max-w-xs">
              Pedoman luhur warisan leluhur masyarakat Sasak Sembalun yang menjaga keharmonisan antara manusia, alam, dan Sang Pencipta.
            </p>
          </div>
          <BookOpen className="absolute -right-12 -bottom-12 text-[#FDFBF7]/5 w-64 h-64 rotate-12" />
        </div>
      </div>

      {/* Rules List */}
      <div className="px-6 space-y-10">
        {AWIG_AWIG.map((section, idx) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D3A376]/20 to-transparent rounded-2xl flex items-center justify-center border border-[#D3A376]/20 shadow-inner">
                {idx === 0 ? <Scale size={24} className="text-[#D3A376]" /> : 
                 idx === 1 ? <Handshake size={24} className="text-[#D3A376]" /> : 
                 <ShieldCheck size={24} className="text-[#D3A376]" />}
              </div>
              <h3 className="text-2xl font-black text-[#FDFBF7] tracking-tighter">{section.title}</h3>
            </div>

            <div className="bg-gradient-to-br from-[#FFE0B2]/5 to-transparent rounded-[40px] border border-[#FFE0B2]/10 shadow-[0_10px_30px_rgba(0,0,0,0.2)] overflow-hidden">
              <div className="p-8 space-y-6">
                {section.rules.map((rule, rIdx) => (
                  <div key={rIdx} className="flex space-x-5 group">
                    <div className="w-8 h-8 bg-[#2D1B19] rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black text-[#D3A376] border border-[#FFE0B2]/10 shadow-inner group-hover:scale-110 transition-transform">
                      {rIdx + 1}
                    </div>
                    <p className="text-sm text-[#D7CCC8] font-bold leading-relaxed group-hover:text-[#FDFBF7] transition-colors">{rule}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-red-500/10 p-8 border-t border-red-500/20 flex items-start space-x-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlertTriangle size={60} className="text-red-400" />
                </div>
                <AlertTriangle size={24} className="text-red-400 flex-shrink-0 mt-1 relative z-10" />
                <div className="relative z-10">
                  <h4 className="text-[10px] font-black text-red-400 uppercase tracking-[0.3em] mb-2">Sanksi Adat (Denda)</h4>
                  <p className="text-sm text-red-200 font-black leading-relaxed">{section.sanction}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-6 mt-12">
        <div className="bg-emerald-500/10 p-8 rounded-[40px] border border-emerald-500/20 flex items-start space-x-5 shadow-lg">
          <Info size={24} className="text-emerald-400 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-2">Maklumat Adat</h4>
            <p className="text-sm text-emerald-200 font-bold leading-relaxed">
              Awig-Awig ini merupakan hukum tertinggi di wilayah adat Sembalun yang telah dikukuhkan oleh Majelis Krama Desa. Pelanggaran terhadap aturan ini akan diproses secara adat melalui sidang di Bale Desa.
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AwigAwig;
