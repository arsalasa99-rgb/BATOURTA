import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, Music2, Play, UserPlus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface VideoItem {
  id: number;
  url: string;
  user: string;
  avatar: string;
  description: string;
  likes: string;
  comments: string;
  shares: string;
  music: string;
  product?: {
    id: number;
    title: string;
    price: string;
    img: string;
  };
}

interface VideoPostProps {
  video: VideoItem;
  isActive: boolean;
}

const VideoPost: React.FC<VideoPostProps> = ({ video, isActive }) => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="relative h-screen w-full snap-start flex items-center justify-center bg-zinc-900">
      {/* Video Placeholder (Image) */}
      <img 
        src={video.url} 
        alt={video.description} 
        className="h-full w-full object-cover opacity-80"
      />

      {/* Play/Pause Overlay */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {!isPlaying && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-black/20 p-6 rounded-full backdrop-blur-sm"
          >
            <Play size={48} className="text-white fill-white" />
          </motion.div>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 z-20">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-[#D3A376] overflow-hidden shadow-lg">
            <img src={video.avatar} alt={video.user} className="w-full h-full object-cover" />
          </div>
          <button className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#D3A376] rounded-full p-0.5 text-[#3E2522] shadow-md border border-[#2D1B19]">
            <UserPlus size={14} />
          </button>
        </div>

        <button 
          onClick={() => setIsLiked(!isLiked)}
          className="flex flex-col items-center"
        >
          <Heart 
            size={32} 
            className={isLiked ? "text-[#D3A376] fill-[#D3A376]" : "text-[#FDFBF7]"} 
          />
          <span className="text-[#FDFBF7] text-xs font-medium mt-1">{video.likes}</span>
        </button>

        <button className="flex flex-col items-center">
          <MessageCircle size={32} className="text-[#FDFBF7]" />
          <span className="text-[#FDFBF7] text-xs font-medium mt-1">{video.comments}</span>
        </button>

        <button className="flex flex-col items-center">
          <Share2 size={32} className="text-[#FDFBF7]" />
          <span className="text-[#FDFBF7] text-xs font-medium mt-1">{video.shares}</span>
        </button>

        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 rounded-full bg-[#2D1B19]/60 backdrop-blur-md border-4 border-[#FFE0B2]/10 flex items-center justify-center"
        >
          <Music2 size={20} className="text-[#D3A376]" />
        </motion.div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-6 left-4 right-16 z-20">
        {/* Yellow Basket (Keranjang Kuning) */}
        {video.product && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/product/product/${video.product?.id}`)}
            className="mb-4 bg-[#FFC107] p-2 rounded-xl flex items-center space-x-3 shadow-lg shadow-yellow-500/20 cursor-pointer max-w-[240px] border border-white/20"
          >
            <div className="w-10 h-10 bg-white rounded-lg overflow-hidden flex-shrink-0">
              <img src={video.product.img} alt={video.product.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[10px] font-black text-gray-900 line-clamp-1 uppercase tracking-tight">{video.product.title}</h4>
              <p className="text-xs font-black text-[#3E2522]">{video.product.price}</p>
            </div>
            <div className="bg-[#3E2522] text-[#FDFBF7] p-1.5 rounded-lg">
              <ShoppingBag size={14} />
            </div>
          </motion.div>
        )}

        <h3 className="text-[#FDFBF7] font-bold text-lg">@{video.user}</h3>
        <p className="text-[#FDFBF7]/90 text-sm mt-2 line-clamp-2 leading-relaxed">{video.description}</p>
        <div className="flex items-center mt-3 text-[#D3A376] text-sm">
          <Music2 size={14} className="mr-2 animate-pulse" />
          <div className="overflow-hidden w-40">
            <motion.p 
              animate={{ x: [0, -100] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="whitespace-nowrap font-medium"
            >
              {video.music} • {video.music}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
};

export default VideoPost;
