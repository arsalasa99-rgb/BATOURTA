import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trash2, Plus, Minus, ChevronRight, ShoppingBag, Check, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedCard } from '../components/ui/Motion';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  // Initialize selected items with all items in cart
  useEffect(() => {
    setSelectedItems(cart.map(item => `${item.type}-${item.id}`));
  }, []);

  const toggleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(item => `${item.type}-${item.id}`));
    }
  };

  const calculateSelectedTotal = () => {
    return cart
      .filter(item => selectedItems.includes(`${item.type}-${item.id}`))
      .reduce((total, item) => {
        const price = parseInt(item.price.replace(/[^0-9]/g, ''));
        return total + (price * item.quantity);
      }, 0);
  };

  const handleCheckout = () => {
    if (selectedItems.length === 0) return;
    // For simulation, we just take the first selected item
    const firstSelectedId = selectedItems[0];
    const item = cart.find(i => `${i.type}-${i.id}` === firstSelectedId);
    if (item) {
      navigate('/checkout', { state: { product: item, quantity: item.quantity, type: item.type } });
    }
  };

  return (
    <PageWrapper className="pb-32 bg-[#FDFBF7] min-h-screen">
      {/* Shopee-style Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="text-gray-800">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Keranjang Saya ({cart.length})</h1>
        </div>
        <button className="text-sm font-medium text-[#D3A376]">Ubah</button>
      </header>

      {/* Free Shipping / Promo Banner */}
      <div className="bg-[#D3A376]/5 px-4 py-2.5 flex items-center space-x-2 border-b border-[#D3A376]/10">
        <div className="bg-[#D3A376] p-0.5 rounded">
          <Check size={10} className="text-white" />
        </div>
        <p className="text-[11px] font-medium text-gray-600">
          Gunakan <span className="text-[#D3A376] font-bold">Voucher Gratis Ongkir</span> untuk pesanan ini
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-24 px-8 text-center">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag size={48} className="text-gray-200" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Wah, keranjangmu kosong</h2>
          <p className="text-gray-400 text-sm mb-8">Yuk, isi dengan produk-produk terbaik dari Sembalun!</p>
          <button 
            onClick={() => navigate('/marketplace')}
            className="px-8 py-3 bg-[#D3A376] text-white rounded-full font-bold shadow-lg shadow-[#D3A376]/20"
          >
            Mulai Belanja
          </button>
        </div>
      ) : (
        <div className="space-y-3 pt-3">
          {/* Store Grouping Simulation */}
          <div className="bg-white border-y border-gray-100">
            <div className="px-4 py-3 flex items-center space-x-3 border-b border-gray-50">
              <button 
                onClick={toggleSelectAll}
                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${selectedItems.length === cart.length ? 'bg-[#D3A376] border-[#D3A376]' : 'border-gray-300 bg-white'}`}
              >
                {selectedItems.length === cart.length && <Check size={14} className="text-white" />}
              </button>
              <div className="flex items-center space-x-2">
                <ShoppingBag size={16} className="text-gray-700" />
                <span className="text-sm font-bold text-gray-800">Batur Sembalun Official</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
            </div>

            <div className="divide-y divide-gray-50">
              {cart.map((item) => {
                const itemId = `${item.type}-${item.id}`;
                const isSelected = selectedItems.includes(itemId);

                return (
                  <div key={itemId} className="p-4 flex items-start space-x-3">
                    <button 
                      onClick={() => toggleSelectItem(itemId)}
                      className={`mt-6 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#D3A376] border-[#D3A376]' : 'border-gray-300 bg-white'}`}
                    >
                      {isSelected && <Check size={14} className="text-white" />}
                    </button>
                    
                    <img src={item.img} className="w-20 h-20 rounded-lg object-cover border border-gray-100" />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug mb-1">{item.title}</h4>
                      <p className="text-[10px] text-gray-400 mb-2">Variasi: Default</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#D3A376]">{item.price}</span>
                        
                        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, item.type, -1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-400 hover:bg-gray-50"
                          >
                            <Minus size={12} />
                          </button>
                          <div className="w-8 h-7 flex items-center justify-center text-xs font-bold text-gray-800 border-x border-gray-200">
                            {item.quantity}
                          </div>
                          <button 
                            onClick={() => updateQuantity(item.id, item.type, 1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommendations / More Items */}
          <div className="px-4 py-4">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Mungkin Kamu Juga Suka</h3>
            <div className="grid grid-cols-2 gap-3">
              {/* Dummy recommendations */}
              {[1, 2].map(i => (
                <div key={i} className="bg-white rounded-xl p-2 border border-gray-100 shadow-sm">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-2 overflow-hidden">
                    <img src={`https://picsum.photos/seed/shop${i}/200/200`} className="w-full h-full object-cover" />
                  </div>
                  <h5 className="text-[11px] font-medium text-gray-800 line-clamp-1">Produk Unggulan {i}</h5>
                  <p className="text-xs font-bold text-[#D3A376] mt-1">Rp 45.000</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shopee-style Bottom Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 max-w-md mx-auto">
          {/* Voucher Bar */}
          <div className="px-4 py-2 flex items-center justify-between border-b border-gray-50">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={16} className="text-[#D3A376]" />
              <span className="text-[11px] font-medium text-gray-600">Voucher Batur & Gratis Ongkir</span>
            </div>
            <ChevronRight size={14} className="text-gray-400" />
          </div>

          <div className="flex items-center h-16">
            <div className="px-4 flex items-center space-x-3 border-r border-gray-50">
              <button 
                onClick={toggleSelectAll}
                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${selectedItems.length === cart.length ? 'bg-[#D3A376] border-[#D3A376]' : 'border-gray-300 bg-white'}`}
              >
                {selectedItems.length === cart.length && <Check size={14} className="text-white" />}
              </button>
              <span className="text-[11px] font-medium text-gray-600 whitespace-nowrap">Semua</span>
            </div>

            <div className="flex-1 px-4 flex flex-col items-end justify-center">
              <div className="flex items-baseline space-x-1">
                <span className="text-[11px] font-medium text-gray-600">Total</span>
                <span className="text-base font-bold text-[#D3A376]">Rp {calculateSelectedTotal().toLocaleString()}</span>
              </div>
              <p className="text-[9px] text-gray-400">Hemat Rp 5.000</p>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={selectedItems.length === 0}
              className={`h-full px-8 font-bold text-sm transition-colors ${selectedItems.length > 0 ? 'bg-[#D3A376] text-white' : 'bg-gray-200 text-gray-400'}`}
            >
              Checkout ({selectedItems.length})
            </button>
          </div>
          
          {/* Safe Area Spacer for Mobile */}
          <div className="h-safe-bottom" />
        </div>
      )}
    </PageWrapper>
  );
}
