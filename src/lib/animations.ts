import { Variants } from 'motion/react';

// iOS-like spring transition
export const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 1,
};

export const softSpring = {
  type: "spring",
  stiffness: 200,
  damping: 25,
};

export const bounceSpring = {
  type: "spring",
  stiffness: 400,
  damping: 15,
};

export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    filter: "blur(4px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1.0], // iOS ease-in-out cubic approximation
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

// 2. TOMBOL HARUS TERASA HIDUP
export const aliveButton: Variants = {
  rest: { 
    scale: 1,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    filter: "brightness(1)"
  },
  hover: { 
    scale: 1.02,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    filter: "brightness(1.05)",
    transition: { duration: 0.2, ease: "easeOut" }
  },
  tap: { 
    scale: 0.96,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    filter: "brightness(0.95)",
    transition: { 
      type: "spring",
      stiffness: 400,
      damping: 15
    }
  }
};

// 1. CARD HARUS TERASA HIDUP
export const aliveCard: Variants = {
  rest: { 
    scale: 1,
    y: 0, 
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
    zIndex: 0
  },
  hover: { 
    scale: 1.02,
    y: -4, 
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    zIndex: 10,
    transition: { duration: 0.3, ease: "easeOut" }
  },
  tap: {
    scale: 0.98,
    y: -2,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    transition: { 
      type: "spring",
      stiffness: 400,
      damping: 20
    }
  }
};

// 5. ICON INTERACTION
export const aliveIcon: Variants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.1, 
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { 
    scale: 0.8, 
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  active: {
    scale: 1.1,
    color: "var(--color-accent, #F59E0B)", // Fallback to amber if var not found
    transition: { type: "spring", stiffness: 300, damping: 10 }
  }
};

// 8. LIST ITEM INTERACTION
export const aliveListItem: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { 
    opacity: 1, 
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  },
  hover: {
    x: 4,
    backgroundColor: "rgba(0,0,0,0.02)",
    transition: { duration: 0.2 }
  },
  tap: {
    scale: 0.98,
    backgroundColor: "rgba(0,0,0,0.05)",
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20
    }
  },
};

// 9. LOADING MICRO ANIMATION
export const shimmerAnimation: Variants = {
  initial: { backgroundPosition: "-200% 0" },
  animate: { 
    backgroundPosition: "200% 0",
    transition: { 
      repeat: Infinity, 
      duration: 1.5, 
      ease: "linear" 
    }
  }
};

// 10. SUBTLE BACKGROUND MOTION
export const backgroundMotion: Variants = {
  animate: {
    backgroundPosition: ["0% 0%", "100% 100%"],
    transition: {
      duration: 20,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "linear"
    }
  }
};

// Re-export old names for backward compatibility
export const buttonPress = aliveButton;
export const cardHover = aliveCard;
