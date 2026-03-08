import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingCart, Filter, Star, Plus, Minus, X, CheckCircle, ChevronRight, ArrowLeft, Heart, Share2, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedCard, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { PRODUCTS } from '../constants';
import { useApp } from '../context/AppContext';

export default function Marketplace() {
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, updateQuantity, cartTotal } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ['Semua', 'Pertanian', 'Kuliner', 'Kriya', 'Fashion'];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      type: 'product',
      title: product.title,
      price: product.price,
      img: product.img,
      quantity: 1
    });
    navigate('/cart');
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    updateQuantity(id, 'product', delta);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const firstItem = cart[0];
    const product = PRODUCTS.find(p => p.id === firstItem.id);
    navigate('/checkout', { state: { product, quantity: firstItem.quantity, type: 'product' } });
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Shopee-style Header */}
      <header className="sticky top-0 z-50 bg-[#2D1B19] shadow-md">
        <div className="p-4 flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="text-[#D3A376]">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-[#D7CCC8]/60" size={18} />
            <input 
              type="text" 
              placeholder="Cari di Batur Marketplace..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-lg text-sm text-[#FDFBF7] placeholder-[#D7CCC8]/40 focus:outline-none focus:ring-1 focus:ring-[#D3A376]"
            />
          </div>
          <button 
            onClick={() => navigate('/cart')}
            className="relative p-2 text-[#D3A376]"
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#2D1B19]">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Categories Bar */}
        <div className="flex space-x-6 px-4 overflow-x-auto no-scrollbar border-b border-[#FFE0B2]/10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-3 text-sm font-medium whitespace-nowrap relative transition-colors ${selectedCategory === cat ? 'text-[#D3A376]' : 'text-[#D7CCC8]/60'}`}
            >
              {cat}
              {selectedCategory === cat && (
                <motion.div layoutId="catTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D3A376]" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Hero Banner Simulation */}
      <div className="p-4">
        <div className="h-32 bg-gradient-to-br from-[#3E2522] to-[#2D1B19] border border-[#D3A376]/20 rounded-2xl p-6 flex items-center justify-between overflow-hidden relative">
          <div className="z-10">
            <h2 className="text-[#D3A376] font-black text-xl italic">FLASH SALE</h2>
            <p className="text-[#FDFBF7]/80 text-xs font-bold uppercase tracking-widest">Diskon s/d 80%</p>
          </div>
          <div className="absolute right-[-20px] top-[-20px] w-40 h-40 bg-[#D3A376]/10 rounded-full blur-3xl" />
          <div className="bg-[#D3A376]/20 backdrop-blur-md px-4 py-2 rounded-xl border border-[#D3A376]/30 text-[#FDFBF7] font-bold text-sm font-mono">
            02 : 14 : 55
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {filteredProducts.map((product) => (
          <AnimatedCard 
            key={product.id}
            onClick={() => navigate(`/product/product/${product.id}`)}
            className="bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="relative aspect-square">
              <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
              {product.originalPrice && (
                <div className="absolute top-0 left-0 bg-[#D3A376] text-[#3E2522] text-[10px] font-bold px-2 py-1 rounded-br-lg">
                  LOKAL
                </div>
              )}
            </div>
            <div className="p-2.5">
              <h3 className="text-[#FDFBF7] text-xs font-medium line-clamp-2 h-8 mb-2 leading-relaxed">{product.title}</h3>
              <div className="flex items-baseline space-x-1 mb-1">
                <span className="text-[#D3A376] font-bold text-sm">{product.price}</span>
              </div>
              {product.originalPrice && (
                <p className="text-[10px] text-[#D7CCC8]/40 line-through mb-2">{product.originalPrice}</p>
              )}
              <div className="flex items-center justify-between mt-auto">
                <button 
                  onClick={(e) => handleAddToCart(product, e)}
                  className="bg-[#D3A376] text-[#3E2522] p-1.5 rounded-lg shadow-sm active:scale-95 transition-transform"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 z-[70] bg-[#2D1B19] rounded-t-[32px] max-h-[85vh] flex flex-col max-w-md mx-auto border-t border-[#D3A376]/20"
            >
              <div className="p-6 border-b border-[#FFE0B2]/10 flex justify-between items-center">
                <h2 className="text-xl font-bold text-[#FDFBF7]">Keranjang Saya</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-[#D7CCC8]/40"><X size={24} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart size={48} className="mx-auto text-[#D7CCC8]/10 mb-4" />
                    <p className="text-[#D7CCC8]/40">Keranjang Anda masih kosong</p>
                  </div>
                ) : (
                  cart.map(item => {
                    return (
                      <div key={`${item.type}-${item.id}`} className="flex items-center space-x-4 bg-[#FFE0B2]/5 p-3 rounded-2xl border border-[#FFE0B2]/10">
                        <img src={item.img} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-[#FDFBF7] line-clamp-1">{item.title}</h4>
                          <p className="text-[#D3A376] font-bold text-xs mt-1">{item.price}</p>
                        </div>
                        <div className="flex items-center space-x-3 bg-[#2D1B19] p-1.5 rounded-xl border border-[#FFE0B2]/10">
                          <button onClick={() => updateQuantity(item.id, item.type, -1)} className="text-[#D7CCC8]/40"><Minus size={14} /></button>
                          <span className="text-[#FDFBF7] text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.type, 1)} className="text-[#D3A376]"><Plus size={14} /></button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-[#FFE0B2]/10 bg-[#2D1B19]">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[#D7CCC8]/60">Total Pembayaran</span>
                    <span className="text-xl font-bold text-[#D3A376]">Rp {cartTotal.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    className="w-full h-14 rounded-2xl bg-[#D3A376] text-[#3E2522] font-bold shadow-lg shadow-[#D3A376]/10 flex items-center justify-center space-x-2"
                  >
                    <span>Checkout Sekarang</span>
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
