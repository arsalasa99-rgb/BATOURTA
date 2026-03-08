import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { User, Lock, Eye, EyeOff, Mail, ArrowRight, Sun, Moon, CheckCircle } from 'lucide-react';
import { PageWrapper, AnimatedButton, AliveIcon } from '../components/ui/Motion';
import { useApp } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (isLogin) {
      // Login Simulation
      setTimeout(() => {
        login();
        navigate('/home');
      }, 1500);
    } else {
      // Registration Simulation
      setTimeout(() => {
        setIsLoading(false);
        setRegistrationSuccess(true);
        setTimeout(() => {
          setRegistrationSuccess(false);
          setIsLogin(true); // Switch to login after success
        }, 2000);
      }, 2000);
    }
  };

  return (
    <PageWrapper className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-[var(--color-bg-start)] to-[var(--color-bg-end)] pb-safe">
      
      {/* Background Elements (Liquid Shapes) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[var(--color-accent)]/20 blur-[100px]"
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[var(--color-secondary)]/20 blur-[80px]"
        />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 flex flex-col h-full justify-center py-8">
        
        {/* Top Section: Logo & Greeting */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <div className="w-28 h-28 mx-auto mb-4 relative flex items-center justify-center">
             <motion.img 
               initial={{ scale: 0.8, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               src="https://i.ibb.co.com/DDXtkJjh/Whats-App-Image-2026-03-07-at-01-21-44.png" 
               alt="BATOURTA Logo" 
               className="w-full h-full object-contain drop-shadow-2xl"
             />
          </div>
          
          <h1 className="text-3xl font-bold text-[var(--color-primary)] tracking-tight">
            {isLogin ? 'Selamat Datang' : 'Buat Akun Baru'}
          </h1>
          <p className="text-[var(--color-secondary)] text-sm font-medium tracking-wide mt-2">
            {isLogin ? 'Masuk untuk melanjutkan perjalananmu' : 'Mulai petualangan Sembalun Anda hari ini'}
          </p>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-8"
        >
          <div className="glass-card rounded-[2.5rem] p-6 sm:p-8 relative overflow-hidden">
            
            {/* Success Overlay */}
            <AnimatePresence>
              {registrationSuccess && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-50 bg-[var(--color-glass-bg)] backdrop-blur-xl flex flex-col items-center justify-center text-center p-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg"
                  >
                    <CheckCircle className="text-white w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[var(--color-primary)]">Berhasil!</h3>
                  <p className="text-[var(--color-secondary)] mt-2">Akun Anda telah dibuat.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 overflow-hidden"
                  >
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-secondary)] transition-colors group-focus-within:text-[var(--color-accent)]">
                        <AliveIcon icon={User} className="w-5 h-5" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Nama Lengkap"
                        className="w-full h-14 pl-12 pr-4 glass-input rounded-2xl focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all placeholder-[var(--color-secondary)]/50"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email Field */}
              <div className="space-y-2">
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-secondary)] transition-colors group-focus-within:text-[var(--color-accent)]">
                    <AliveIcon icon={Mail} className="w-5 h-5" />
                  </div>
                  <input 
                    type="email" 
                    placeholder="Alamat Email"
                    className="w-full h-14 pl-12 pr-4 glass-input rounded-2xl focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all placeholder-[var(--color-secondary)]/50"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-secondary)] transition-colors group-focus-within:text-[var(--color-accent)]">
                    <AliveIcon icon={Lock} className="w-5 h-5" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Password"
                    className="w-full h-14 pl-12 pr-12 glass-input rounded-2xl focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 transition-all placeholder-[var(--color-secondary)]/50"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                
                {isLogin && (
                  <div className="flex justify-end">
                    <button type="button" className="text-xs font-medium text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors">
                      Lupa Password?
                    </button>
                  </div>
                )}
              </div>

              {/* Main Button */}
              <AnimatedButton
                type="submit"
                disabled={isLoading}
                className="w-full h-14 bg-[var(--color-primary)] text-[var(--color-bg-start)] rounded-full font-semibold shadow-lg shadow-[var(--color-primary)]/20 flex items-center justify-center space-x-2 hover:bg-[var(--color-primary)]/90 transition-all disabled:opacity-70 mt-4"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span className="tracking-wide">{isLogin ? 'MASUK' : 'DAFTAR SEKARANG'}</span>
                )}
                {!isLoading && <ArrowRight size={18} />}
              </AnimatedButton>

            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--color-secondary)]/20"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-transparent text-[var(--color-secondary)] backdrop-blur-sm">atau lanjutkan dengan</span>
              </div>
            </div>

            {/* Google Button */}
            <AnimatedButton
              onClick={() => navigate('/home')}
              className="w-full h-14 glass-panel text-[var(--color-primary)] rounded-2xl font-medium shadow-sm flex items-center justify-center space-x-3 hover:bg-white/40 transition-colors"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              <span>Google</span>
            </AnimatedButton>

          </div>
        </motion.div>

        {/* Footer Toggle */}
        <motion.div 
          layout
          className="mt-8 text-center"
        >
          <p className="text-[var(--color-secondary)] text-sm">
            {isLogin ? 'Belum punya akun? ' : 'Sudah punya akun? '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-[var(--color-primary)] hover:underline transition-all"
            >
              {isLogin ? 'Daftar sekarang' : 'Masuk disini'}
            </button>
          </p>
        </motion.div>

      </div>
    </PageWrapper>
  );
}
