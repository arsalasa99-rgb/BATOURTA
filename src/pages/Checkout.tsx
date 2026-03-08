import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  MapPin, 
  Truck, 
  CreditCard, 
  Wallet, 
  ShieldCheck, 
  CheckCircle, 
  ChevronRight,
  Info,
  Gift,
  Zap,
  Calendar,
  Users,
  Clock,
  Ticket
} from 'lucide-react';
import { PageWrapper, fadeInUp, staggerContainer } from '../components/ui/Motion';

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity, type } = location.state || {};
  
  const [step, setStep] = useState(0); // 0: Checkout, 1: Processing, 2: Success
  const [paymentMethod, setPaymentMethod] = useState('BaturPay');

  useEffect(() => {
    if (!product) {
      navigate('/home');
    }
  }, [product, navigate]);

  if (!product) return null;

  const isBooking = type === 'accommodation' || type === 'guide' || type === 'rental' || type === 'package';
  const priceNum = parseInt(product.price.replace(/[^0-9]/g, ''));
  const subtotal = priceNum * quantity;
  const shipping = isBooking ? 0 : 15000;
  const serviceFee = isBooking ? 5000 : 0;
  const total = subtotal + shipping + serviceFee;

  const handlePay = () => {
    setStep(1);
    setTimeout(() => setStep(2), 2500);
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Modern Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#2D1B19]/95 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center max-w-md mx-auto">
        <button onClick={() => navigate(-1)} className="text-[#FDFBF7] mr-4 hover:bg-[#FFE0B2]/10 p-2 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-[#FDFBF7]">Konfirmasi Pesanan</h1>
      </header>

      <div className="pt-20 px-4 space-y-4">
        {/* Conditional Header Section */}
        {isBooking ? (
          <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black text-[#D3A376] uppercase tracking-widest flex items-center">
                <Calendar size={14} className="mr-2" /> Detail Reservasi
              </h3>
              <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-black px-2 py-1 rounded-full uppercase border border-emerald-500/30">Konfirmasi Instan</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-[#D7CCC8]">
                <Clock size={16} className="mr-3 text-[#D3A376]" />
                <span>Check-in: <span className="font-bold text-[#FDFBF7]">Besok, 14:00</span></span>
              </div>
              <div className="flex items-center text-sm text-[#D7CCC8]">
                <Users size={16} className="mr-3 text-[#D3A376]" />
                <span>Tamu: <span className="font-bold text-[#FDFBF7]">{quantity} Orang</span></span>
              </div>
              <div className="flex items-center text-sm text-[#D7CCC8]">
                <MapPin size={16} className="mr-3 text-[#D3A376]" />
                <span className="line-clamp-1">{product.loc || 'Sembalun, Lombok Timur'}</span>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black text-[#D3A376] uppercase tracking-widest flex items-center">
                <MapPin size={14} className="mr-2" /> Alamat Pengiriman
              </h3>
              <button className="text-[10px] font-bold text-[#D3A376] hover:underline">Ubah</button>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-1">
                <p className="text-sm font-bold text-[#FDFBF7]">Arsala | 0812-3456-7890</p>
                <p className="text-xs text-[#D7CCC8]/60 mt-1 leading-relaxed">
                  Jl. Pariwisata No. 12, Desa Sembalun Lawang, Kec. Sembalun, Lombok Timur, NTB 83656
                </p>
              </div>
              <ChevronRight size={16} className="text-[#D7CCC8]/30 mt-1" />
            </div>
          </section>
        )}

        {/* Product Summary */}
        <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#2D1B19] border border-[#FFE0B2]/10">
              <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <span className="text-[8px] font-black text-[#D3A376] uppercase tracking-widest mb-1 block">{type}</span>
              <h4 className="text-sm font-bold text-[#FDFBF7] line-clamp-2 leading-snug">{product.title}</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-[#D3A376] font-black text-base">{product.price}</span>
                <span className="text-xs font-bold text-[#D7CCC8]/40">x{quantity}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping/Service Option */}
        {!isBooking && (
          <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-black text-[#D3A376] uppercase tracking-widest flex items-center">
                <Truck size={14} className="mr-2" /> Opsi Pengiriman
              </h3>
              <button className="text-[10px] font-bold text-[#D3A376] hover:underline">Ubah</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#FFE0B2]/10 rounded-2xl border border-[#FFE0B2]/10">
              <div>
                <p className="text-sm font-bold text-[#FDFBF7]">Reguler (Lokal Sembalun)</p>
                <p className="text-[10px] text-[#D7CCC8]/60 mt-0.5">Estimasi tiba: Besok</p>
              </div>
              <span className="text-sm font-black text-[#FDFBF7]">Rp 15.000</span>
            </div>
          </section>
        )}

        {/* Vouchers */}
        <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm flex items-center justify-between cursor-pointer hover:bg-[#FFE0B2]/10 transition-colors">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 border border-rose-500/20">
              <Ticket size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#FDFBF7]">Voucher BATOURTA</p>
              <p className="text-[10px] text-[#D7CCC8]/40">Gunakan voucher untuk hemat lebih banyak</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-[#D7CCC8]/30" />
        </section>

        {/* Payment Method */}
        <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-[#D3A376] uppercase tracking-widest flex items-center">
              <CreditCard size={14} className="mr-2" /> Metode Pembayaran
            </h3>
          </div>
          <div className="space-y-3">
            <button 
              onClick={() => setPaymentMethod('BaturPay')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${paymentMethod === 'BaturPay' ? 'bg-[#D3A376]/10 border-[#D3A376]' : 'bg-[#2D1B19] border-[#FFE0B2]/10'}`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20">
                  <Wallet size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-[#FDFBF7]">BaturPay</p>
                  <p className="text-[10px] text-[#D7CCC8]/40 font-medium">Saldo: Rp 250.000</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'BaturPay' ? 'border-[#D3A376] bg-[#D3A376]' : 'border-[#D7CCC8]/20'}`}>
                {paymentMethod === 'BaturPay' && <CheckCircle size={14} className="text-[#3E2522]" />}
              </div>
            </button>
            
            <button 
              onClick={() => setPaymentMethod('Bank Transfer')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${paymentMethod === 'Bank Transfer' ? 'bg-[#D3A376]/10 border-[#D3A376]' : 'bg-[#2D1B19] border-[#FFE0B2]/10'}`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <CreditCard size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-[#FDFBF7]">Transfer Bank</p>
                  <p className="text-[10px] text-[#D7CCC8]/40 font-medium">BCA, Mandiri, BNI</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'Bank Transfer' ? 'border-[#D3A376] bg-[#D3A376]' : 'border-[#D7CCC8]/20'}`}>
                {paymentMethod === 'Bank Transfer' && <CheckCircle size={14} className="text-[#3E2522]" />}
              </div>
            </button>
          </div>
        </section>

        {/* Price Breakdown */}
        <section className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-3xl p-5 shadow-sm space-y-3">
          <div className="flex justify-between text-xs text-[#D7CCC8]/60">
            <span>Subtotal untuk Produk</span>
            <span className="font-bold text-[#FDFBF7]">Rp {subtotal.toLocaleString()}</span>
          </div>
          {shipping > 0 && (
            <div className="flex justify-between text-xs text-[#D7CCC8]/60">
              <span>Subtotal Pengiriman</span>
              <span className="font-bold text-[#FDFBF7]">Rp {shipping.toLocaleString()}</span>
            </div>
          )}
          {serviceFee > 0 && (
            <div className="flex justify-between text-xs text-[#D7CCC8]/60">
              <span>Biaya Layanan</span>
              <span className="font-bold text-[#FDFBF7]">Rp {serviceFee.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-black text-[#FDFBF7] pt-3 border-t border-[#FFE0B2]/10">
            <span>Total Pembayaran</span>
            <span className="text-[#D3A376]">Rp {total.toLocaleString()}</span>
          </div>
        </section>

        <div className="flex items-center space-x-2 text-[10px] text-[#D7CCC8]/40 justify-center py-6">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span className="font-medium uppercase tracking-wider">Pembayaran aman & terenkripsi oleh BATOURTA</span>
        </div>
      </div>

      {/* Bottom Payment Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#2D1B19]/95 backdrop-blur-md border-t border-[#FFE0B2]/10 p-4 flex items-center justify-between max-w-md mx-auto shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <div className="text-left">
          <p className="text-[10px] font-black text-[#D7CCC8]/40 uppercase tracking-widest">Total Bayar</p>
          <p className="text-xl font-black text-[#D3A376]">Rp {total.toLocaleString()}</p>
        </div>
        <button 
          onClick={handlePay}
          className="bg-[#D3A376] text-[#3E2522] px-10 h-14 rounded-2xl font-black text-sm shadow-xl shadow-[#D3A376]/20 active:scale-95 transition-transform"
        >
          Bayar Sekarang
        </button>
      </div>

      {/* Processing & Success Overlays */}
      <AnimatePresence>
        {step === 1 && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#2D1B19]/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="relative">
              <div className="w-24 h-24 border-4 border-[#FFE0B2]/10 rounded-full" />
              <div className="absolute top-0 left-0 w-24 h-24 border-4 border-[#D3A376] border-t-transparent rounded-full animate-spin" />
              <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D3A376]" size={32} />
            </div>
            <h2 className="text-2xl font-black text-[#FDFBF7] mt-8 mb-2">Memproses Transaksi</h2>
            <p className="text-[#D7CCC8]/60 text-sm font-medium">Mohon tidak menutup aplikasi, kami sedang mengamankan pembayaran Anda...</p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#2D1B19] flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 12, delay: 0.2 }}
              className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center mb-10 shadow-2xl shadow-emerald-500/30"
            >
              <CheckCircle size={64} className="text-white" />
            </motion.div>
            <h2 className="text-4xl font-black text-[#FDFBF7] mb-4 tracking-tighter">Berhasil!</h2>
            <p className="text-[#D7CCC8]/60 text-sm mb-12 leading-relaxed font-medium max-w-xs">
              Terima kasih! Pesanan Anda telah diterima dan akan segera diproses oleh warga lokal Sembalun.
            </p>
            
            <div className="w-full space-y-4 max-w-xs">
              <button 
                onClick={() => navigate('/profile')}
                className="w-full h-16 rounded-2xl bg-[#D3A376] text-[#3E2522] font-black shadow-xl shadow-[#D3A376]/20 active:scale-95 transition-transform"
              >
                Lihat Pesanan Saya
              </button>
              <button 
                onClick={() => navigate('/home')}
                className="w-full h-16 rounded-2xl border-2 border-[#FFE0B2]/10 text-[#D7CCC8]/40 font-black hover:bg-[#FFE0B2]/5 active:scale-95 transition-transform"
              >
                Kembali ke Beranda
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
