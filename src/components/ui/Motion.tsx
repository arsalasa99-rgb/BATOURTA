import React, { useRef, useState } from 'react';
import { motion, HTMLMotionProps, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { 
  pageTransition, 
  aliveButton, 
  aliveCard, 
  aliveIcon, 
  aliveListItem,
  shimmerAnimation,
  backgroundMotion
} from '../../lib/animations';
import { cn } from '../../lib/utils';

export * from '../../lib/animations';

// Page Wrapper
export const PageWrapper = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    variants={pageTransition}
    initial="initial"
    animate="animate"
    exit="exit"
    className={cn("w-full min-h-screen", className)}
  >
    {children}
  </motion.div>
);

// 2. TOMBOL HARUS TERASA HIDUP
interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const AnimatedButton = ({ children, className, variant = 'primary', ...props }: AnimatedButtonProps) => {
  return (
    <motion.button
      variants={aliveButton}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className={cn(
        "relative overflow-hidden rounded-xl font-medium transition-colors",
        // Add a subtle glass shine effect on hover
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-200%] hover:before:animate-[shimmer_1.5s_infinite]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// 1. CARD HARUS TERASA HIDUP & 4. LIQUID GLASS REFLECTION
interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  enableGlare?: boolean;
}

export const AnimatedCard = ({ children, className, enableGlare = true, ...props }: AnimatedCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Mouse move handler for glare effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !enableGlare) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 30 });

  // Transform mouse position to rotation (subtle 3D effect)
  // We are NOT applying full 3D rotation to avoid layout issues, just using it for the glare gradient
  
  const glareX = useSpring(x, { stiffness: 200, damping: 30 });
  const glareY = useSpring(y, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      ref={ref}
      variants={aliveCard}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-2xl bg-white dark:bg-zinc-900 overflow-hidden",
        "border border-white/20 dark:border-white/5", // Glass border
        className
      )}
      {...props}
    >
      {/* 4. LIQUID GLASS REFLECTION LAYER */}
      {enableGlare && (
        <motion.div
          style={{
            background: useMotionTemplate`
              radial-gradient(
                circle at ${glareX.get() * 100 + 50}% ${glareY.get() * 100 + 50}%,
                rgba(255, 255, 255, 0.15) 0%,
                transparent 80%
              )
            `,
            opacity: 0.6,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

// 5. ICON INTERACTION
interface AliveIconProps extends HTMLMotionProps<"div"> {
  icon: React.ElementType;
  isActive?: boolean;
  className?: string;
  onClick?: () => void;
}

export const AliveIcon = ({ icon: Icon, isActive, className, onClick, ...props }: AliveIconProps) => (
  <motion.div
    variants={aliveIcon}
    initial="rest"
    whileHover="hover"
    whileTap="tap"
    animate={isActive ? "active" : "rest"}
    onClick={onClick}
    className={cn("cursor-pointer p-1 rounded-full", className)}
    {...props}
  >
    <Icon className="w-full h-full" />
    {isActive && (
      <motion.div
        layoutId="activeIconGlow"
        className="absolute inset-0 bg-accent/20 rounded-full blur-md -z-10"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
  </motion.div>
);

// 8. LIST ITEM INTERACTION
export const AliveListItem = ({ children, className, ...props }: HTMLMotionProps<"li">) => (
  <motion.li
    variants={aliveListItem}
    className={cn("cursor-pointer rounded-lg p-2", className)}
    {...props}
  >
    {children}
  </motion.li>
);

// 9. LOADING MICRO ANIMATION
export const SkeletonLoader = ({ className }: { className?: string }) => (
  <motion.div
    variants={shimmerAnimation}
    initial="initial"
    animate="animate"
    className={cn(
      "rounded-md bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-zinc-800 dark:via-zinc-700 dark:to-zinc-800",
      "bg-[length:200%_100%]",
      className
    )}
  />
);

// 10. SUBTLE BACKGROUND MOTION
export const LiquidBackground = () => (
  <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
    <motion.div
      variants={backgroundMotion}
      animate="animate"
      className="absolute inset-0 opacity-30"
      style={{
        background: "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.1), rgba(255, 255, 255, 0))",
        filter: "blur(60px)",
      }}
    />
    <motion.div
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px]"
    />
    <motion.div
      animate={{
        x: [0, -100, 0],
        y: [0, 50, 0],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400/10 blur-[100px]"
    />
  </div>
);

// Thematic Loader (Sunrise/Mountain) - Kept as is, it's good
export const ThematicLoader = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-center justify-center", className)}>
    <div className="relative w-16 h-16">
      {/* Mountain Outline */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-primary/20">
        <path d="M10 90 L50 30 L90 90 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      
      {/* Sun Rising Animation */}
      <motion.div
        animate={{ 
          y: [20, -20, 20],
          opacity: [0.5, 1, 0.5],
          scale: [0.8, 1.1, 0.8]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gradient-to-t from-accent to-[#FFE0B2] shadow-[0_0_15px_rgba(211,163,118,0.6)]"
      />
      
      {/* Rotating Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border-t-2 border-accent/50"
      />
    </div>
    <motion.p 
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="mt-2 text-xs font-medium text-secondary tracking-widest uppercase"
    >
      Loading...
    </motion.p>
  </div>
);

// Success Animation
export const SuccessAnimation = () => (
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto"
  >
    <motion.div
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </motion.div>
  </motion.div>
);
