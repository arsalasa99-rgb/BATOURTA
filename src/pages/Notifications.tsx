import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, ShoppingBag, MessageCircle, Info, Tag, ChevronLeft, CheckCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, fadeInUp, staggerContainer } from '../components/ui/Motion';

export default function Notifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'order', title: 'Pesanan Dikirim', desc: 'Bawang Putih Sembalun Anda sedang dalam perjalanan.', time: '2 jam yang lalu', unread: true },
    { id: 2, type: 'chat', title: 'Pesan Baru', desc: 'Pak Budi: "Siap, besok saya jemput di penginapan."', time: '5 jam yang lalu', unread: true },
    { id: 3, type: 'info', title: 'Info Cuaca', desc: 'Peringatan kabut tebal di jalur pendakian sore ini.', time: '1 hari yang lalu', unread: false },
    { id: 4, type: 'promo', title: 'Voucher Baru!', desc: 'Gunakan kode RINJANI50 untuk diskon homestay.', time: '2 hari yang lalu', unread: false },
    { id: 5, type: 'order', title: 'Pembayaran Berhasil', desc: 'Terima kasih! Pembayaran untuk Kopi Arabika telah kami terima.', time: '3 hari yang lalu', unread: false },
  ]);

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const deleteNotification = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleSimulate = (notif: any) => {
    if (notif.type === 'chat') {
      navigate('/chat/1');
      return;
    }
    
    if (notif.type === 'order') {
      navigate('/orders', { state: { tab: 'shipped' } });
      return;
    }

    const messages: Record<string, string> = {
      info: 'Membuka detail informasi penting terkait keselamatan dan kenyamanan di Sembalun.',
      promo: 'Membuka halaman voucher untuk klaim diskon belanja produk UMKM.',
    };
    
    navigate('/simulation', { 
      state: { 
        title: notif.title, 
        message: messages[notif.type] || 'Membuka detail notifikasi.',
        type: notif.type === 'promo' ? 'success' : 'info'
      } 
    });
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'order': return <ShoppingBag size={18} className="text-orange-400" />;
      case 'chat': return <MessageCircle size={18} className="text-blue-400" />;
      case 'info': return <Info size={18} className="text-teal-400" />;
      case 'promo': return <Tag size={18} className="text-rose-400" />;
      default: return <Bell size={18} className="text-[#D3A376]" />;
    }
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#2D1B19]/95 backdrop-blur-md border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between max-w-md mx-auto">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="text-[#FDFBF7]">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-[#FDFBF7]">Notifikasi</h1>
        </div>
        <button 
          onClick={markAllAsRead}
          className="text-xs text-[#D3A376] font-bold"
        >
          Tandai Semua Dibaca
        </button>
      </header>

      {/* List */}
      <div className="p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {notifications.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="py-20 flex flex-col items-center justify-center text-center"
            >
              <Bell size={48} className="text-[#D7CCC8]/20 mb-4" />
              <p className="text-[#D7CCC8]">Belum ada notifikasi baru</p>
            </motion.div>
          ) : (
            notifications.map((notif) => (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onClick={() => handleSimulate(notif)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${notif.unread ? 'bg-[#D3A376]/10 border-[#D3A376]/30' : 'bg-[#FFE0B2]/5 border-[#FFE0B2]/10'}`}
              >
                <div className="flex space-x-4">
                  <div className={`w-10 h-10 rounded-xl bg-[#2D1B19] flex items-center justify-center shrink-0`}>
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className={`text-sm font-bold truncate pr-4 ${notif.unread ? 'text-[#FDFBF7]' : 'text-[#D7CCC8]'}`}>{notif.title}</h3>
                      <span className="text-[10px] text-[#D7CCC8]/50 whitespace-nowrap">{notif.time}</span>
                    </div>
                    <p className="text-xs text-[#D7CCC8] mt-1 line-clamp-2 leading-relaxed">{notif.desc}</p>
                  </div>
                </div>
                
                {/* Unread Dot */}
                {notif.unread && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full" />
                )}

                {/* Delete Button (Hidden by default, shown on hover) */}
                <button 
                  onClick={(e) => deleteNotification(notif.id, e)}
                  className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-red-500/50 hover:text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer Info */}
      {notifications.length > 0 && (
        <p className="text-center text-[10px] text-[#D7CCC8]/30 mt-8 uppercase tracking-widest">
          Notifikasi akan dihapus otomatis setelah 30 hari
        </p>
      )}
    </PageWrapper>
  );
}
