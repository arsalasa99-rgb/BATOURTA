import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  ShoppingCart, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  MessageCircle, 
  Plus, 
  Minus,
  Truck,
  Info,
  Clock,
  Users,
  MoreHorizontal,
  Store,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PageWrapper, fadeInUp, staggerContainer } from '../components/ui/Motion';
import { PRODUCTS, ACCOMMODATIONS, GUIDES, RENTALS, PACKAGES, STORIES } from '../constants';

export default function ProductDetail() {
  const { id, type } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    let found = null;
    const itemId = parseInt(id || '0');
    
    if (type === 'product') found = PRODUCTS.find(p => p.id === itemId);
    else if (type === 'accommodation') found = ACCOMMODATIONS.find(p => p.id === itemId);
    else if (type === 'guide') found = GUIDES.find(p => p.id === itemId);
    else if (type === 'rental') found = RENTALS.find(p => p.id === itemId);
    else if (type === 'package') found = PACKAGES.find(p => p.id === itemId);
    else if (type === 'story') found = STORIES.find(p => p.id === itemId);
    
    if (found) setProduct(found);
    else {
      setProduct({
        id: itemId,
        title: "Item Tidak Ditemukan",
        price: "Rp 0",
        rating: 0,
        sold: "0",
        img: "https://images.unsplash.com/photo-1594322436404-5a0526db4d13?q=80&w=800&auto=format&fit=crop",
        desc: "Maaf, item yang Anda cari tidak tersedia."
      });
    }
    window.scrollTo(0, 0);
  }, [id, type]);

  if (!product) return null;

  const isStory = type === 'story';
  const isBooking = ['accommodation', 'guide', 'rental', 'package'].includes(type || '');

  const handleBuyNow = () => {
    if (isStory && product.relatedProductId) {
      navigate(`/product/product/${product.relatedProductId}`);
      return;
    }
    navigate('/checkout', { state: { product, quantity, type, isBooking } });
  };

  return (
    <PageWrapper className="pb-24 px-0 bg-[#2D1B19] min-h-screen">
      {/* Shopee-style Floating Header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-[#2D1B19]/40 backdrop-blur-md flex items-center justify-center text-[#FDFBF7] border border-[#FFE0B2]/10"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="flex space-x-2">
          <button className="w-9 h-9 rounded-full bg-[#2D1B19]/40 backdrop-blur-md flex items-center justify-center text-[#FDFBF7] border border-[#FFE0B2]/10">
            <Share2 size={18} />
          </button>
          <button 
            onClick={() => navigate('/marketplace')}
            className="w-9 h-9 rounded-full bg-[#2D1B19]/40 backdrop-blur-md flex items-center justify-center text-[#FDFBF7] border border-[#FFE0B2]/10 relative"
          >
            <ShoppingCart size={18} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-[#2D1B19]">2</span>
          </button>
          <button className="w-9 h-9 rounded-full bg-[#2D1B19]/40 backdrop-blur-md flex items-center justify-center text-[#FDFBF7] border border-[#FFE0B2]/10">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className="relative aspect-square w-full bg-[#2D1B19]">
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={product.img || product.image} 
          alt={product.title || product.name} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute bottom-4 right-4 bg-[#2D1B19]/60 backdrop-blur-md px-2 py-1 rounded text-[10px] text-[#FDFBF7] border border-[#FFE0B2]/10">
          1 / 1
        </div>
      </div>

      {/* Main Info Section */}
      <div className="bg-[#FFE0B2]/5 p-4 mb-2 border-b border-[#FFE0B2]/10">
        <div className="flex items-baseline space-x-2 mb-2">
          <span className="text-2xl font-bold text-[#D3A376]">{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-[#D7CCC8]/40 line-through">{product.originalPrice}</span>
          )}
          {product.originalPrice && (
            <span className="bg-[#D3A376] text-[#3E2522] text-[10px] font-bold px-1 rounded">
              -{Math.round((1 - parseInt(product.price.replace(/\D/g,'')) / parseInt(product.originalPrice.replace(/\D/g,''))) * 100)}%
            </span>
          )}
        </div>

        <h1 className="text-base font-medium text-[#FDFBF7] leading-snug mb-3">
          {isBooking && <span className="bg-[#D3A376] text-[#3E2522] text-[10px] font-bold px-1.5 py-0.5 rounded mr-2 uppercase">Booking</span>}
          {type === 'product' && <span className="bg-[#D3A376] text-[#3E2522] text-[10px] font-bold px-1.5 py-0.5 rounded mr-2 uppercase">Lokal</span>}
          {product.title || product.name}
        </h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center text-[#D3A376]">
              <Star size={14} fill="currentColor" className="mr-0.5" />
              <span className="text-sm font-bold text-[#FDFBF7]">{product.rating}</span>
            </div>
            <div className="h-3 w-[1px] bg-[#FFE0B2]/10" />
            <span className="text-sm text-[#D7CCC8]/60">{product.sold || product.reviews} Terjual</span>
          </div>
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="text-[#D7CCC8]/40"
          >
            <Heart size={22} fill={isLiked ? "#D3A376" : "none"} className={isLiked ? "text-[#D3A376]" : ""} />
          </button>
        </div>
      </div>

      {/* Shipping / Booking Info */}
      <div className="bg-[#FFE0B2]/5 p-4 mb-2 border-b border-[#FFE0B2]/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Truck size={18} className="text-[#D3A376]" />
            <div>
              <p className="text-xs text-[#FDFBF7]">Ongkos Kirim: <span className="font-bold text-[#D3A376]">Rp 0 - Rp 15.000</span></p>
              <p className="text-[10px] text-[#D7CCC8]/40">Pengiriman dari {product.location || product.loc || 'Sembalun'}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-[#D7CCC8]/20" />
        </div>
        <div className="flex items-center space-x-3">
          <ShieldCheck size={18} className="text-emerald-500" />
          <p className="text-xs text-[#FDFBF7]">Garansi Batur: <span className="text-[#D7CCC8]/40">Dapatkan item pesananmu atau uang kembali.</span></p>
        </div>
      </div>

      {/* Shop Info */}
      <div className="bg-[#FFE0B2]/5 p-4 mb-2 flex items-center justify-between border-b border-[#FFE0B2]/10">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-[#FFE0B2]/10 border border-[#FFE0B2]/10 overflow-hidden">
            <img src={`https://picsum.photos/seed/${product.shop || 'shop'}/100/100`} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#FDFBF7]">{product.shop || 'Official Store Sembalun'}</h4>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="text-[10px] text-emerald-500 font-medium">Online</span>
              <span className="text-[10px] text-[#D7CCC8]/40">|</span>
              <span className="text-[10px] text-[#D7CCC8]/40">{product.location || 'Sembalun'}</span>
            </div>
          </div>
        </div>
        <button className="px-4 py-1.5 border border-[#D3A376] text-[#D3A376] text-xs font-bold rounded-lg">Kunjungi Toko</button>
      </div>

      {/* Product Description */}
      <div className="bg-[#FFE0B2]/5 p-4 mb-2 border-b border-[#FFE0B2]/10">
        <h3 className="text-sm font-bold text-[#FDFBF7] mb-4 border-l-4 border-[#D3A376] pl-3 uppercase tracking-widest">Rincian Produk</h3>
        <div className="space-y-3">
          <div className="flex text-xs">
            <span className="w-24 text-[#D7CCC8]/40">Kategori</span>
            <span className="flex-1 text-[#D3A376]">{product.category || product.type}</span>
          </div>
          <div className="flex text-xs">
            <span className="w-24 text-[#D7CCC8]/40">Stok</span>
            <span className="flex-1 text-[#FDFBF7]">{product.stock || 'Tersedia'}</span>
          </div>
          <div className="flex text-xs">
            <span className="w-24 text-[#D7CCC8]/40">Dikirim Dari</span>
            <span className="flex-1 text-[#FDFBF7]">{product.location || product.loc || 'Sembalun'}</span>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-[#FFE0B2]/10">
          <p className="text-xs text-[#D7CCC8] leading-relaxed whitespace-pre-line">
            {product.desc || product.description || product.content}
          </p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-[#FFE0B2]/5 p-4 mb-2 border-b border-[#FFE0B2]/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-[#FDFBF7]">Penilaian Produk</h3>
          <button className="text-[#D3A376] text-xs flex items-center">Lihat Semua <ChevronRight size={14} /></button>
        </div>
        <div className="flex items-center space-x-1 mb-4">
          <Star size={12} className="text-[#D3A376]" fill="currentColor" />
          <span className="text-xs font-bold text-[#D3A376]">{product.rating}/5</span>
          <span className="text-xs text-[#D7CCC8]/40 ml-1">({product.reviewsCount || product.reviews} penilaian)</span>
        </div>
        {/* Simulated Review */}
        <div className="border-t border-[#FFE0B2]/10 pt-4">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-[#FFE0B2]/20" />
            <span className="text-[10px] font-medium text-[#FDFBF7]">User_Batur_123</span>
          </div>
          <div className="flex mb-2">
            {[1,2,3,4,5].map(i => <Star key={i} size={8} className="text-[#D3A376]" fill="currentColor" />)}
          </div>
          <p className="text-[10px] text-[#D7CCC8]/60 mb-2">Produknya sangat memuaskan, pengiriman cepat dan packing aman. Recommended!</p>
          <div className="flex space-x-2">
            <div className="w-16 h-16 bg-[#FFE0B2]/10 rounded-lg" />
            <div className="w-16 h-16 bg-[#FFE0B2]/10 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#2D1B19] border-t border-[#FFE0B2]/10 flex h-16 max-w-md mx-auto">
        <button className="flex-1 flex flex-col items-center justify-center border-r border-[#FFE0B2]/10 text-[#D7CCC8]/60">
          <MessageCircle size={20} />
          <span className="text-[8px] mt-0.5 uppercase tracking-tighter">Chat</span>
        </button>
        <button 
          onClick={() => navigate('/simulation', { state: { message: "Item berhasil ditambahkan ke keranjang!" } })}
          className="flex-1 flex flex-col items-center justify-center border-r border-[#FFE0B2]/10 text-[#D7CCC8]/60"
        >
          <ShoppingCart size={20} />
          <span className="text-[8px] mt-0.5 uppercase tracking-tighter">Keranjang</span>
        </button>
        <button 
          onClick={handleBuyNow}
          className="flex-[2] bg-[#D3A376] text-[#3E2522] font-bold text-sm"
        >
          {isStory ? 'Beli Produk Terkait' : (isBooking ? 'Pesan Sekarang' : 'Beli Sekarang')}
        </button>
      </div>
    </PageWrapper>
  );
}
