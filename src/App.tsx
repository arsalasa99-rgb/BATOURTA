import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';

// Pages (Placeholders for now)
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import HomePage from './pages/Home';
import Explore from './pages/Explore';
import Book from './pages/Book';
import Events from './pages/Events';
import Green from './pages/Green';
import Profile from './pages/Profile';
import Video from './pages/Video';
import Notifications from './pages/Notifications';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Simulation from './pages/Simulation';
import AIAssistant from './pages/AIAssistant';
import BookingCenter from './pages/BookingCenter';
import Marketplace from './pages/Marketplace';
import Storytelling from './pages/Storytelling';
import Warta from './pages/Warta';
import BaturJalan from './pages/BaturJalan';
import AwigAwig from './pages/AwigAwig';
import EventCalendar from './pages/EventCalendar';
import ChatDetail from './pages/ChatDetail';
import OrderStatus from './pages/OrderStatus';
import Cart from './pages/Cart';

// Components
import BottomNav from './components/BottomNav';
import { LiquidBackground } from './components/ui/Motion';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      {/* @ts-expect-error Routes accepts key for animation but types don't reflect it */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/book" element={<Book />} />
        <Route path="/events" element={<Events />} />
        <Route path="/green" element={<Green />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/video" element={<Video />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/product/:type/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/booking-center" element={<BookingCenter />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/storytelling" element={<Storytelling />} />
        <Route path="/warta" element={<Warta />} />
        <Route path="/transport" element={<BaturJalan />} />
        <Route path="/awig-awig" element={<AwigAwig />} />
        <Route path="/event-calendar" element={<EventCalendar />} />
        <Route path="/chat/:id" element={<ChatDetail />} />
        <Route path="/orders" element={<OrderStatus />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  const location = useLocation();
  const showNavRoutes = ['/home', '/video', '/notifications', '/profile'];
  const showNav = showNavRoutes.includes(location.pathname);

  const { scrollY } = useScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    const delta = latest - previous;
    
    // Hide if scroll down > 20px
    if (delta > 20 && latest > 50) {
      setIsNavVisible(false);
    } 
    // Show if scroll up > 10px
    else if (delta < -10) {
      setIsNavVisible(true);
    }
    
    lastScrollY.current = latest;
  });

  // Reset visibility on route change
  useEffect(() => {
    setIsNavVisible(true);
  }, [location.pathname]);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-light-bg relative overflow-hidden shadow-2xl">
      {/* Background Elements for depth */}
      <LiquidBackground />
      
      <div className="relative z-10 min-h-screen pb-20">
        <AnimatedRoutes />
      </div>

      {showNav && <BottomNav isVisible={isNavVisible} />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
