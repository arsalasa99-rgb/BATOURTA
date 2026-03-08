import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Package, Truck, CreditCard, CheckCircle, Search, MoreVertical, MessageCircle, MapPin, Clock } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';
import { PRODUCTS } from '../constants';

const OrderStatus = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialTab = location.state?.tab || 'unpaid';
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs = [
    { id: 'unpaid', label: 'Belum Bayar', icon: <CreditCard size={18} /> },
    { id: 'packed', label: 'Dikemas', icon: <Package size={18} /> },
    { id: 'shipped', label: 'Dikirim', icon: <Truck size={18} /> },
    { id: 'completed', label: 'Selesai', icon: <CheckCircle size={18} /> },
  ];

  const mockOrders = {
    unpaid: [
      { id: 'ORD-12345', product: PRODUCTS[0], qty: 2, total: "Rp 90.000", time: "2026-03-06 10:00" },
      { id: 'ORD-12346', product: PRODUCTS[4], qty: 1, total: "Rp 35.000", time: "2026-03-06 11:30" },
    ],
    packed: [
      { id: 'ORD-12340', product: PRODUCTS[1], qty: 3, total: "Rp 225.000", time: "2026-03-05 14:00" },
    ],
    shipped: [
      { id: 'ORD-12338', product: PRODUCTS[2], qty: 1, total: "Rp 450.000", time: "2026-03-04 09:00", courier: "J&T Express", resi: "JT123456789" },
    ],
    completed: [
      { id: 'ORD-12330', product: PRODUCTS[5], qty: 5, total: "Rp 125.000", time: "2026-03-01 16:00" },
    ]
  };

  const currentOrders = mockOrders[activeTab as keyof typeof mockOrders] || [];

  return (
    <PageWrapper className="pb-24 bg-[#2D1B19] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#2D1B19]/80 backdrop-blur-md border-b border-[#FFE0B2]/10">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate(-1)} className="p-1 hover:bg-[#FFE0B2]/10 rounded-full">
              <ChevronLeft size={24} className="text-[#FDFBF7]" />
            </button>
            <h1 className="text-lg font-black text-[#FDFBF7] tracking-tight">Pesanan Saya</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-[#FFE0B2]/10 rounded-full">
              <Search size={20} className="text-[#D7CCC8]/60" />
            </button>
            <button className="p-2 hover:bg-[#FFE0B2]/10 rounded-full">
              <MessageCircle size={20} className="text-[#D7CCC8]/60" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto no-scrollbar px-2 pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[100px] py-4 flex flex-col items-center space-y-1 relative transition-all
                ${activeTab === tab.id ? 'text-[#D3A376]' : 'text-[#D7CCC8]/40'}
              `}
            >
              {tab.icon}
              <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D3A376]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="p-4 space-y-4">
        <AnimatePresence mode="wait">
          {currentOrders.length > 0 ? (
            currentOrders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#FFE0B2]/5 rounded-3xl border border-[#FFE0B2]/10 shadow-sm overflow-hidden"
              >
                <div className="p-4 border-b border-[#FFE0B2]/10 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShoppingBag size={14} className="text-[#D3A376]" />
                    <span className="text-[10px] font-black text-[#FDFBF7] uppercase tracking-widest">{order.product.shop}</span>
                  </div>
                  <span className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest">
                    {activeTab === 'unpaid' ? 'Menunggu Pembayaran' : 
                     activeTab === 'packed' ? 'Sedang Dikemas' : 
                     activeTab === 'shipped' ? 'Dalam Pengiriman' : 'Selesai'}
                  </span>
                </div>

                <div className="p-4 flex space-x-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-[#FFE0B2]/10">
                    <img src={order.product.img} alt={order.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-black text-[#FDFBF7] line-clamp-1">{order.product.title}</h4>
                      <p className="text-[10px] text-[#D7CCC8]/40 font-bold mt-1">Variasi: Default</p>
                      <p className="text-[10px] text-[#D7CCC8]/40 font-bold">x{order.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-[#D3A376]">{order.total}</p>
                    </div>
                  </div>
                </div>

                {activeTab === 'shipped' && (
                  <div className="px-4 py-3 bg-[#FFE0B2]/10 border-t border-[#FFE0B2]/10 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Truck size={14} className="text-emerald-500" />
                      <span className="text-[10px] font-bold text-[#D7CCC8]/60">
                        {(order as any).courier}: {(order as any).resi}
                      </span>
                    </div>
                    <button className="text-[10px] font-black text-[#D3A376] uppercase tracking-widest">Lacak</button>
                  </div>
                )}

                <div className="p-4 border-t border-[#FFE0B2]/10 flex items-center justify-between">
                  <span className="text-[9px] text-[#D7CCC8]/40 font-bold">{order.time}</span>
                  <div className="flex space-x-2">
                    {activeTab === 'unpaid' && (
                      <button 
                        onClick={() => navigate('/checkout', { state: { item: order.product } })}
                        className="px-6 py-2 bg-[#D3A376] text-[#3E2522] text-[10px] font-black rounded-xl shadow-lg shadow-[#D3A376]/20 active:scale-95 transition-transform"
                      >
                        Bayar Sekarang
                      </button>
                    )}
                    {activeTab === 'shipped' && (
                      <button 
                        onClick={() => navigate('/simulation', { state: { message: `Konfirmasi pesanan ${order.id} diterima.` } })}
                        className="px-6 py-2 bg-[#D3A376] text-[#3E2522] text-[10px] font-black rounded-xl shadow-lg shadow-[#D3A376]/20 active:scale-95 transition-transform"
                      >
                        Pesanan Diterima
                      </button>
                    )}
                    <button className="p-2 border border-[#FFE0B2]/10 rounded-xl text-[#D7CCC8]/40 hover:bg-[#FFE0B2]/10">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-[#FFE0B2]/5 rounded-full flex items-center justify-center mb-6 border border-[#FFE0B2]/10">
                <Package size={32} className="text-[#D7CCC8]/20" />
              </div>
              <h3 className="text-lg font-black text-[#FDFBF7] mb-2">Belum Ada Pesanan</h3>
              <p className="text-[#D7CCC8]/40 text-xs font-medium max-w-[200px]">
                Sepertinya Anda belum melakukan transaksi apa pun di kategori ini.
              </p>
              <button 
                onClick={() => navigate('/marketplace')}
                className="mt-8 px-8 py-3 bg-[#D3A376] text-[#3E2522] text-xs font-black rounded-2xl shadow-xl shadow-[#D3A376]/20"
              >
                Belanja Sekarang
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

const ShoppingBag = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

export default OrderStatus;
