import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, Info, CheckCircle, AlertCircle, Clock, ShieldCheck, 
  Wallet, ArrowUpRight, ArrowDownLeft, Plus, History, 
  QrCode, MapPin, Calendar, Users, Ticket, Download, Share2,
  CreditCard, Receipt, HelpCircle, ChevronRight
} from 'lucide-react';
import { PageWrapper, fadeInUp, staggerContainer } from '../components/ui/Motion';

export default function Simulation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { 
    title = 'Simulation Mode', 
    message, 
    type = 'info', 
    mode = 'generic', // generic, wallet, ticket, booking_detail
    data = {} 
  } = location.state || {};

  const icons = {
    info: <Info size={32} className="text-blue-400" />,
    success: <CheckCircle size={32} className="text-emerald-400" />,
    warning: <AlertCircle size={32} className="text-amber-400" />,
    error: <AlertCircle size={32} className="text-rose-400" />,
    clock: <Clock size={32} className="text-orange-400" />,
    shield: <ShieldCheck size={32} className="text-teal-400" />,
  };

  const renderWallet = () => (
    <div className="space-y-6 text-left">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-[#D3A376] to-[#A67C52] rounded-[32px] p-8 text-[#3E2522] shadow-xl shadow-[#D3A376]/20 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Total Saldo BaturPay</p>
          <h3 className="text-4xl font-black tracking-tighter mb-8">Rp 1.250.000</h3>
          
          <div className="flex items-center space-x-4">
            <button className="flex-1 bg-[#3E2522] text-[#D3A376] h-12 rounded-2xl flex items-center justify-center space-x-2 font-bold text-xs shadow-lg">
              <Plus size={16} />
              <span>Top Up</span>
            </button>
            <button className="flex-1 bg-white/20 backdrop-blur-md text-[#3E2522] h-12 rounded-2xl flex items-center justify-center space-x-2 font-bold text-xs border border-white/30">
              <ArrowUpRight size={16} />
              <span>Transfer</span>
            </button>
          </div>
        </div>
        <Wallet className="absolute -right-8 -bottom-8 text-[#3E2522]/5 w-48 h-48 rotate-12" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Receipt, label: 'Tagihan' },
          { icon: CreditCard, label: 'Kartu' },
          { icon: History, label: 'Riwayat' },
          { icon: HelpCircle, label: 'Bantuan' }
        ].map((item, i) => (
          <button key={i} className="flex flex-col items-center space-y-2">
            <div className="w-12 h-12 bg-[#FFE0B2]/5 rounded-2xl flex items-center justify-center text-[#D3A376] border border-[#FFE0B2]/10">
              <item.icon size={20} />
            </div>
            <span className="text-[10px] font-bold text-[#D7CCC8]/60 uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black text-[#FDFBF7] uppercase tracking-widest">Transaksi Terakhir</h4>
          <button className="text-[10px] font-bold text-[#D3A376] uppercase tracking-widest">Lihat Semua</button>
        </div>
        
        <div className="space-y-3">
          {[
            { title: 'Pembayaran Tiket Rinjani', date: '7 Mar 2026', amount: '-Rp 150.000', type: 'out' },
            { title: 'Top Up via Bank Mandiri', date: '6 Mar 2026', amount: '+Rp 500.000', type: 'in' },
            { title: 'Beli Oleh-oleh Batur', date: '5 Mar 2026', amount: '-Rp 45.000', type: 'out' }
          ].map((tx, i) => (
            <div key={i} className="bg-[#FFE0B2]/5 p-4 rounded-2xl border border-[#FFE0B2]/10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'in' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {tx.type === 'in' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#FDFBF7]">{tx.title}</p>
                  <p className="text-[10px] text-[#D7CCC8]/40 font-medium">{tx.date}</p>
                </div>
              </div>
              <p className={`text-sm font-black ${tx.type === 'in' ? 'text-emerald-400' : 'text-[#FDFBF7]'}`}>{tx.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTicket = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl relative">
        {/* Ticket Header */}
        <div className="bg-[#D3A376] p-6 text-[#3E2522] flex justify-between items-center">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60">E-Ticket BATOURTA</p>
            <h3 className="text-lg font-black tracking-tight">{data.title || 'Event / Booking'}</h3>
          </div>
          <div className="w-12 h-12 bg-[#3E2522] rounded-2xl flex items-center justify-center text-[#D3A376]">
            <Ticket size={24} />
          </div>
        </div>

        {/* QR Code Section */}
        <div className="p-8 text-center border-b-2 border-dashed border-gray-100 relative">
          <div className="w-48 h-48 bg-gray-50 rounded-3xl mx-auto mb-6 flex items-center justify-center p-4 border border-gray-100">
            <QrCode size={140} className="text-[#3E2522]" />
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">BT-99283-XQ</p>
          
          {/* Ticket Notches */}
          <div className="absolute -left-4 bottom-[-16px] w-8 h-8 bg-[#2D1B19] rounded-full" />
          <div className="absolute -right-4 bottom-[-16px] w-8 h-8 bg-[#2D1B19] rounded-full" />
        </div>

        {/* Ticket Details */}
        <div className="p-8 space-y-6 text-left">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Tanggal</p>
              <p className="text-sm font-bold text-[#3E2522]">{data.date || '12 Mar 2026'}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Waktu</p>
              <p className="text-sm font-bold text-[#3E2522]">{data.time || '08:00 WITA'}</p>
            </div>
          </div>
          
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Lokasi</p>
            <div className="flex items-center text-sm font-bold text-[#3E2522]">
              <MapPin size={14} className="mr-1 text-[#D3A376]" />
              {data.location || 'Sembalun, Lombok Timur'}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/100?u=user" alt="User" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pemegang Tiket</p>
                <p className="text-xs font-bold text-[#3E2522]">Batur Traveler</p>
              </div>
            </div>
            <div className="bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              Valid
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="flex-1 h-14 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl flex items-center justify-center space-x-2 text-[#FDFBF7] font-bold text-sm">
          <Download size={18} />
          <span>Simpan PDF</span>
        </button>
        <button className="flex-1 h-14 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl flex items-center justify-center space-x-2 text-[#FDFBF7] font-bold text-sm">
          <Share2 size={18} />
          <span>Bagikan</span>
        </button>
      </div>
    </div>
  );

  const renderBookingDetail = () => (
    <div className="space-y-6 text-left">
      <div className="bg-[#FFE0B2]/5 rounded-[32px] border border-[#FFE0B2]/10 overflow-hidden">
        <div className="p-6 border-b border-[#FFE0B2]/10 flex items-center justify-between">
          <h3 className="font-bold text-[#FDFBF7]">Detail Pesanan</h3>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full font-black uppercase tracking-widest">Selesai</span>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex items-start space-x-4">
            <img src={data.img || "https://th.bing.com/th/id/OIP.z979e2VNSNqwavod06ACKAHaE8?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"} className="w-20 h-20 rounded-2xl object-cover border border-[#FFE0B2]/10" />
            <div>
              <h4 className="font-bold text-[#FDFBF7] leading-tight mb-1">{data.title || 'Rinjani Lodge Sembalun'}</h4>
              <p className="text-xs text-[#D7CCC8]/60 mb-2">{data.loc || 'Sembalun Lawang'}</p>
              <div className="flex items-center space-x-2">
                <Calendar size={12} className="text-[#D3A376]" />
                <span className="text-[10px] text-[#D7CCC8]/60 font-medium">12 - 14 Mar 2026</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#FFE0B2]/10">
            <div className="flex justify-between items-center">
              <span className="text-xs text-[#D7CCC8]/60">ID Pesanan</span>
              <span className="text-xs font-bold text-[#FDFBF7]">TRV-9928374</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-[#D7CCC8]/60">Metode Pembayaran</span>
              <span className="text-xs font-bold text-[#FDFBF7]">BaturPay</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-[#D7CCC8]/60">Total Pembayaran</span>
              <span className="text-sm font-black text-[#D3A376]">{data.price || 'Rp 1.700.000'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full h-14 bg-[#D3A376] text-[#3E2522] rounded-2xl font-black text-sm shadow-lg shadow-[#D3A376]/20 flex items-center justify-center space-x-2">
          <Download size={18} />
          <span>Unduh E-Voucher</span>
        </button>
        <button className="w-full h-14 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl font-bold text-[#FDFBF7] text-sm flex items-center justify-center space-x-2">
          <Receipt size={18} />
          <span>Lihat Invoice</span>
        </button>
      </div>
    </div>
  );

  const renderGeneric = () => (
    <div className="bg-[#FFE0B2]/5 backdrop-blur-xl border border-[#FFE0B2]/10 rounded-[40px] p-8 shadow-2xl w-full">
      <div className="w-20 h-20 bg-[#FFE0B2]/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
        {icons[type as keyof typeof icons] || icons.info}
      </div>
      
      <h2 className="text-2xl font-bold text-[#FDFBF7] mb-4 leading-tight">{title}</h2>
      <p className="text-[#D7CCC8] text-sm leading-relaxed mb-8">
        {message}
      </p>
      
      <div className="space-y-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-full h-14 rounded-2xl bg-[#D3A376] text-[#3E2522] font-bold shadow-lg shadow-[#D3A376]/20"
        >
          Kembali
        </button>
        <button 
          onClick={() => navigate('/home')}
          className="w-full h-14 rounded-2xl border border-[#FFE0B2]/10 text-[#D7CCC8] font-bold"
        >
          Ke Beranda
        </button>
      </div>
    </div>
  );

  return (
    <PageWrapper className="pb-24 px-6 bg-[#2D1B19] min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#2D1B19]/95 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center max-w-md mx-auto">
        <button onClick={() => navigate(-1)} className="text-[#FDFBF7] mr-4 p-2 hover:bg-[#FFE0B2]/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-[#FDFBF7]">{title}</h1>
      </header>

      <div className="flex-1 flex flex-col pt-24 pb-12">
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          className="w-full"
        >
          {mode === 'wallet' && renderWallet()}
          {mode === 'ticket' && renderTicket()}
          {mode === 'booking_detail' && renderBookingDetail()}
          {mode === 'generic' && renderGeneric()}
        </motion.div>
        
        <p className="mt-auto pt-12 text-center text-[10px] text-[#D7CCC8]/30 uppercase tracking-[0.4em] font-black">
          BATOURTA Simulation Mode
        </p>
      </div>
    </PageWrapper>
  );
}
