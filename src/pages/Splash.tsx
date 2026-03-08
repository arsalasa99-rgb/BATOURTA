import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

// List of critical images to preload
const IMAGES_TO_PRELOAD = [
  // Onboarding
  "https://i.ibb.co.com/hx2mQYXy/Gemini-Generated-Image-old2siold2siold2.png",
  "https://i.ibb.co.com/sdGx67pP/Gemini-Generated-Image-8snn8d8snn8d8snn.png",
  "https://i.ibb.co.com/b4Ph94R/Gemini-Generated-Image-tr75bctr75bctr75.png",
  "https://i.ibb.co.com/5gnQhTWV/Gemini-Generated-Image-fymkuifymkuifymk.png",
  // Home
  "https://i.pravatar.cc/150?img=12",
  "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=800&auto=format&fit=crop",
  // Explore & Events
  "https://th.bing.com/th/id/OIP.VEPlFl2LNoaiGEju8FinMwHaGu?w=169&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop"
];

export default function Splash() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [exitAnimation, setExitAnimation] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = IMAGES_TO_PRELOAD.length;
    
    const preloadImage = (src: string) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(src);
        img.onerror = () => resolve(src);
      });
    };

    const loadAllImages = async () => {
      // Minimum display time 4.5 seconds to allow full cinematic sequence
      const minTimePromise = new Promise(resolve => setTimeout(resolve, 4500));
      
      const imagePromises = IMAGES_TO_PRELOAD.map(async (src) => {
        await preloadImage(src);
        loadedCount++;
        setProgress(Math.round((loadedCount / totalImages) * 100));
      });

      await Promise.all([Promise.all(imagePromises), minTimePromise]);
      setIsLoaded(true);
      setExitAnimation(true);
      
      // Wait for exit animation to finish before navigating
      setTimeout(() => {
        navigate('/onboarding');
      }, 1200);
    };

    loadAllImages();
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#3E2522]">
      {/* Scene 1: Atmospheric Background & Mist */}
      <AnimatePresence>
        {!exitAnimation && (
          <motion.div 
            className="absolute inset-0 z-0"
            exit={{ opacity: 0, scale: 1.1, transition: { duration: 1 } }}
          >
            {/* Deep Earthy Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#3E2522] via-[#5D4037] to-[#8C6E63]" />
            
            {/* Moving Mist/Fog Layers */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 0.4, x: 0 }}
              transition={{ duration: 5, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-[200%] h-1/2 bg-gradient-to-t from-white/10 to-transparent blur-[80px]"
            />
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 0.3, x: -20 }}
              transition={{ duration: 6, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[-10%] right-0 w-[200%] h-1/2 bg-gradient-to-t from-[#FFE0B2]/10 to-transparent blur-[60px]"
            />

            {/* Floating Light Particles (Embun Pagi) */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100, x: Math.random() * 100 }}
                animate={{ 
                  opacity: [0, 0.8, 0], 
                  y: -150, 
                  x: (Math.random() - 0.5) * 100,
                  scale: [0, 1.5, 0]
                }}
                transition={{ 
                  duration: 2 + Math.random() * 3, 
                  repeat: Infinity, 
                  delay: Math.random() * 2,
                  ease: "easeInOut"
                }}
                className="absolute rounded-full bg-[#FFE0B2] blur-[2px]"
                style={{
                  width: Math.random() * 4 + 2 + 'px',
                  height: Math.random() * 4 + 2 + 'px',
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 2: Mountain Silhouette & Sunrise */}
      <AnimatePresence>
        {!exitAnimation && (
          <motion.div 
            className="absolute inset-0 z-0 flex items-end justify-center pointer-events-none"
            exit={{ y: 100, opacity: 0, transition: { duration: 0.8 } }}
          >
            {/* Sun Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 100 }}
              animate={{ opacity: 1, scale: 1.2, y: -50 }}
              transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
              className="absolute bottom-[30%] w-80 h-80 rounded-full bg-[#D3A376] blur-[100px] opacity-50"
            />
            
            {/* Mountain Silhouette (Stylized Rinjani) */}
            <motion.svg
              viewBox="0 0 1440 320"
              className="absolute bottom-0 w-full h-auto opacity-40 text-[#2D1B19]"
              initial={{ y: 200, opacity: 0 }}
              animate={{ y: 0, opacity: 0.4 }}
              transition={{ duration: 2, ease: "circOut" }}
            >
              <path fill="currentColor" fillOpacity="1" d="M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,192C1120,181,1280,139,1360,117.3L1440,96L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene 3: Logo Reveal (Liquid Glass) */}
      <div className="relative z-10 flex flex-col items-center">
        <AnimatePresence>
          {!exitAnimation ? (
            <motion.div
              key="logo-container"
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ 
                scale: 20, 
                opacity: 0, 
                filter: "blur(20px)",
                transition: { duration: 0.8, ease: "easeInOut" } 
              }}
              transition={{ 
                duration: 1.2, 
                delay: 1, 
                type: "spring", 
                stiffness: 100, 
                damping: 10 
              }}
              className="relative w-28 h-28 mb-4"
            >
              {/* Burst Effect behind logo */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0] }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute inset-0 rounded-full bg-white/30 blur-xl"
              />

              {/* Logo Image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.img 
                  src="https://i.ibb.co.com/DDXtkJjh/Whats-App-Image-2026-03-07-at-01-21-44.png" 
                  alt="BATOURTA Logo" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
                />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Text Reveal */}
        <AnimatePresence>
          {!exitAnimation && (
            <motion.div
              key="text-container"
              initial={{ opacity: 0, y: 20, letterSpacing: "1em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.2em" }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
              transition={{ delay: 1.8, duration: 1, ease: "easeOut" }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold text-[#FFE0B2] drop-shadow-md font-sans">
                BATOURTA
              </h1>
              <p className="text-[#D3A376] text-xs font-medium tracking-[0.3em] uppercase mt-2 opacity-90">
                Teman Perjalanan Sembalun
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene 4: Loading Animation (Sunrise Progress Ring) */}
        <AnimatePresence>
          {!exitAnimation && (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 2.5 }}
              className="mt-12 relative w-12 h-12 flex items-center justify-center"
            >
              {/* Background Track */}
              <div className="absolute inset-0 rounded-full border-2 border-white/10" />
              
              {/* Rotating Gradient Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#D3A376]"
                style={{ filter: "drop-shadow(0 0 4px #D3A376)" }}
              />
              
              {/* Inner Pulse */}
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-2 h-2 rounded-full bg-[#FFE0B2] blur-[1px]"
              />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Loading Percentage (Subtle) */}
        <AnimatePresence>
          {!exitAnimation && (
            <motion.p
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 2.7 }}
              className="mt-4 text-[10px] text-[#8C6E63] font-mono"
            >
              {progress}%
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
