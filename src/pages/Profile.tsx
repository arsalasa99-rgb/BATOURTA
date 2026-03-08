import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  ChevronRight, 
  Wallet, 
  Gift, 
  Clock, 
  Heart, 
  Star, 
  HelpCircle, 
  LogOut, 
  ShieldCheck, 
  User, 
  CreditCard, 
  Package, 
  Truck, 
  MessageSquare, 
  Bell,
  Camera,
  Share2,
  Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, fadeInUp, staggerContainer } from '../components/ui/Motion';

export default function Profile() {
  const navigate = useNavigate();

  const handleSimulate = (title: string, message: string, type: string = 'info', mode: string = 'generic', data: any = {}) => {
    navigate('/simulation', { state: { title, message, type, mode, data } });
  };

  const orderStatuses = [
    { id: 'unpaid', icon: Wallet, label: 'Belum Bayar', count: 1, title: 'Pesanan Belum Dibayar', msg: 'Anda memiliki 1 pesanan yang menunggu pembayaran. Segera selesaikan pembayaran agar pesanan Anda dapat diproses oleh warga lokal.' },
    { id: 'packed', icon: Package, label: 'Dikemas', count: 2, title: 'Pesanan Sedang Dikemas', msg: '2 pesanan Anda sedang disiapkan dengan penuh kasih oleh pengrajin Sembalun. Kami akan segera memberi tahu Anda saat pesanan siap dikirim.' },
    { id: 'shipped', icon: Truck, label: 'Dikirim', count: 0, title: 'Pesanan Sedang Dikirim', msg: 'Belum ada pesanan yang sedang dalam perjalanan. Pesan produk lokal sekarang untuk mendukung ekonomi Sembalun!' },
    { id: 'completed', icon: Star, label: 'Beri Nilai', count: 5, title: 'Beri Penilaian', msg: 'Terima kasih telah berbelanja! Anda memiliki 5 pesanan yang siap dinilai. Penilaian Anda sangat berarti bagi perkembangan UMKM lokal kami.' },
  ];

  const menuGroups = [
    {
      title: 'Dompet Saya',
      items: [
        { icon: Wallet, label: 'BaturPay', sub: 'Rp 1.250.000', color: 'text-orange-400', title: 'BaturPay Wallet', msg: 'Saldo BaturPay Anda aman dan siap digunakan untuk transaksi instan di seluruh ekosistem BATOURTA.', mode: 'wallet' },
        { icon: Award, label: 'Koin Batur', sub: '1.250 Koin', color: 'text-yellow-400', title: 'Koin Batur', msg: 'Kumpulkan lebih banyak Koin Batur dengan berbelanja dan berpartisipasi dalam event lokal untuk mendapatkan diskon menarik.' },
        { icon: Gift, label: 'Voucher Saya', sub: '5 Voucher', color: 'text-rose-400', title: 'Voucher Saya', msg: 'Anda memiliki 5 voucher aktif yang bisa digunakan untuk potongan harga homestay dan produk UMKM.' },
      ]
    },
    {
      title: 'Aktivitas Saya',
      items: [
        { icon: Heart, label: 'Favorit Saya', sub: '12 Produk', color: 'text-red-400', title: 'Favorit Saya', msg: 'Daftar produk dan layanan yang Anda sukai. Klik untuk melihat detail dan memesan kembali.' },
        { icon: Clock, label: 'Terakhir Dilihat', sub: '24 Item', color: 'text-blue-400', title: 'Riwayat Jelajah', msg: 'Melihat kembali apa yang baru saja Anda cari untuk memudahkan Anda menemukan kembali layanan terbaik.' },
        { icon: User, label: 'Awig-Awig Digital', sub: 'Terverifikasi', color: 'text-teal-400', title: 'Status Awig-Awig', msg: 'Anda telah menyetujui pakta integritas budaya Sembalun. Terima kasih telah menjadi wisatawan yang bertanggung jawab.' },
      ]
    },
    {
      title: 'Pusat Bantuan',
      items: [
        { icon: HelpCircle, label: 'Pusat Bantuan', color: 'text-indigo-400', title: 'Bantuan & Dukungan', msg: 'Tim kami siap membantu kendala Anda 24/7. Hubungi kami melalui chat atau telepon darurat.' },
        { icon: ShieldCheck, label: 'Kebijakan Privasi', color: 'text-green-400', title: 'Privasi & Keamanan', msg: 'Data Anda dilindungi dengan standar keamanan tinggi. Kami menghargai privasi setiap pengguna BATOURTA.' },
        { icon: Settings, label: 'Pengaturan Akun', color: 'text-gray-400', title: 'Pengaturan', msg: 'Kelola profil, alamat pengiriman, dan preferensi notifikasi Anda di sini.' },
      ]
    }
  ];

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Header Profile */}
      <div className="relative h-72 w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=800&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-40" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B19] via-[#2D1B19]/50 to-transparent" />
        
        <div className="absolute top-12 left-0 right-0 px-6 flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full border-4 border-[#D3A376] overflow-hidden shadow-2xl">
              <img src="https://i.pravatar.cc/150?u=arsala" className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={() => handleSimulate('Ubah Foto Profil', 'Fitur unggah foto profil sedang disiapkan. Gunakan kamera Anda untuk mengambil foto terbaik di Sembalun.', 'info')}
              className="absolute bottom-0 right-0 w-8 h-8 bg-[#D3A376] rounded-full flex items-center justify-center text-[#3E2522] border-2 border-[#2D1B19]"
            >
              <Camera size={14} />
            </button>
          </div>
          
          <h2 className="text-2xl font-bold text-[#FDFBF7] mt-4">Arsala</h2>
          <div className="flex items-center space-x-2 mt-1">
            <span className="bg-[#D3A376]/20 text-[#D3A376] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#D3A376]/30">Member Gold</span>
            <span className="text-[#D7CCC8] text-xs">|</span>
            <span className="text-[#D7CCC8] text-xs">Sembalun Lover</span>
          </div>

          <div className="flex space-x-8 mt-6">
            <div className="text-center">
              <p className="text-[#FDFBF7] font-bold">124</p>
              <p className="text-[10px] text-[#D7CCC8] uppercase tracking-wider">Mengikuti</p>
            </div>
            <div className="text-center">
              <p className="text-[#FDFBF7] font-bold">5.2k</p>
              <p className="text-[10px] text-[#D7CCC8] uppercase tracking-wider">Pengikut</p>
            </div>
            <div className="text-center">
              <p className="text-[#FDFBF7] font-bold">850</p>
              <p className="text-[10px] text-[#D7CCC8] uppercase tracking-wider">Koin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pesanan Saya */}
      <div className="px-6 -mt-6 relative z-10">
        <div className="bg-[#FFE0B2]/5 backdrop-blur-xl border border-[#FFE0B2]/10 rounded-3xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[#FDFBF7] font-bold">Pesanan Saya</h3>
            <button 
              onClick={() => navigate('/orders')}
              className="text-xs text-[#D3A376] flex items-center"
            >
              Lihat Riwayat <ChevronRight size={14} />
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            {orderStatuses.map((status, idx) => (
              <button 
                key={idx} 
                onClick={() => navigate('/orders', { state: { tab: status.id } })}
                className="flex flex-col items-center space-y-2"
              >
                <div className="relative">
                  <status.icon size={24} className="text-[#D7CCC8]" />
                  {status.count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-[#2D1B19]">
                      {status.count}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-[#D7CCC8] text-center leading-tight">{status.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Groups */}
      <div className="px-6 mt-6 space-y-6">
        {menuGroups.map((group, gIdx) => (
          <div key={gIdx}>
            <h3 className="text-[#D3A376] text-xs font-bold uppercase tracking-widest mb-3 ml-2">{group.title}</h3>
            <div className="bg-[#FFE0B2]/5 backdrop-blur-xl border border-[#FFE0B2]/10 rounded-3xl overflow-hidden">
              {group.items.map((item, iIdx) => (
                <button 
                  key={iIdx}
                  onClick={() => handleSimulate(item.title, item.msg, 'info', (item as any).mode || 'generic')}
                  className={`w-full flex items-center justify-between p-4 hover:bg-[#FFE0B2]/10 transition-colors ${iIdx !== group.items.length - 1 ? 'border-b border-[#FFE0B2]/5' : ''}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-2xl bg-[#2D1B19] flex items-center justify-center ${item.color}`}>
                      <item.icon size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-[#FDFBF7]">{item.label}</p>
                      {item.sub && <p className="text-[10px] text-[#D7CCC8]">{item.sub}</p>}
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-[#D7CCC8]/30" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-6 mt-8 mb-12">
        <button 
          onClick={() => navigate('/login')}
          className="w-full h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold flex items-center justify-center space-x-2"
        >
          <LogOut size={20} />
          <span>Keluar Akun</span>
        </button>
        <p className="text-center text-[10px] text-[#D7CCC8]/30 mt-6 uppercase tracking-[0.2em]">BATOURTA v1.0.4-beta</p>
      </div>
    </PageWrapper>
  );
}
