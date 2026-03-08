import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Play, Bell, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  isVisible: boolean;
}

export default function BottomNav({ isVisible }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Beranda', path: '/home' },
    { icon: Play, label: 'Video', path: '/video' },
    { icon: Bell, label: 'Notifikasi', path: '/notifications' },
    { icon: User, label: 'Saya', path: '/profile' },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none"
        >
          <div className="pointer-events-auto bg-[#2D1B19]/80 backdrop-blur-2xl border border-[#FFE0B2]/10 shadow-2xl shadow-black/40 rounded-[32px] flex items-center p-2 gap-1 mx-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className="relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl group"
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#FFE0B2]/10 rounded-2xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  <motion.div
                    animate={isActive ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
                    className={cn(
                      "transition-colors duration-200",
                      isActive ? "text-[#D3A376]" : "text-[#D7CCC8]/60 group-hover:text-[#D7CCC8]"
                    )}
                  >
                    <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                  </motion.div>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="nav-dot"
                      className="absolute bottom-2 w-1 h-1 rounded-full bg-[#D3A376]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
