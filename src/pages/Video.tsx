import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Music2, Play, Pause, UserPlus } from 'lucide-react';
import { PageWrapper } from '../components/ui/Motion';
import VideoPost, { VideoItem } from '../components/VideoPost';

const VIDEOS: VideoItem[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop",
    user: "sembalun_explorer",
    avatar: "https://i.pravatar.cc/150?img=1",
    description: "Pagi yang indah di Bukit Selong! 🏔️ #Sembalun #Lombok #Travel",
    likes: "12.5K",
    comments: "450",
    shares: "1.2K",
    music: "Original Sound - Sembalun Nature",
    product: {
      id: 1,
      title: "Bawang Putih Sembalun Super",
      price: "Rp 45.000",
      img: "https://th.bing.com/th/id/OIP.GY4FpZkZWdVP_CcDD1F0IQHaEa?w=311&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    }
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    user: "rinjani_trekker",
    avatar: "https://i.pravatar.cc/150?img=2",
    description: "Persiapan mendaki Rinjani. Jangan lupa bawa jaket tebal! ❄️ #Rinjani #Hiking",
    likes: "45.2K",
    comments: "1.2K",
    shares: "5.6K",
    music: "Adventure Awaits - Epic Music",
    product: {
      id: 2,
      title: "Madu Hutan Rinjani Asli",
      price: "Rp 125.000",
      img: "https://th.bing.com/th/id/OIP.yuBJZCVJrSFXj6orUnyqsAHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    }
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=800&auto=format&fit=crop",
    user: "kopi_sembalun",
    avatar: "https://i.pravatar.cc/150?img=3",
    description: "Proses roasting kopi arabika terbaik dari ketinggian 1200mdpl. ☕ #Coffee #Sembalun",
    likes: "8.9K",
    comments: "120",
    shares: "340",
    music: "Chill Vibes - Lofi Coffee",
    product: {
      id: 5,
      title: "Kopi Arabika Sembalun 250g",
      price: "Rp 65.000",
      img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop"
    }
  }
];

export default function Video() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      const index = Math.round(containerRef.current.scrollTop / window.innerHeight);
      setActiveIndex(index);
    }
  };

  return (
    <PageWrapper className="h-screen w-full bg-black overflow-hidden p-0">
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
      >
        {VIDEOS.map((video, index) => (
          <VideoPost 
            key={video.id} 
            video={video} 
            isActive={index === activeIndex} 
          />
        ))}
      </div>
    </PageWrapper>
  );
}


