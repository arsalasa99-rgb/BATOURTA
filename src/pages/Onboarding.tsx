import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { PageWrapper, AnimatedButton } from '../components/ui/Motion';

const slides = [
  {
    id: 1,
    title: "Selamat Datang di BATOURTA",
    desc: "Teman perjalanan digital untuk menjelajahi keindahan Sembalun.",
    image: "https://i.ibb.co.com/hx2mQYXy/Gemini-Generated-Image-old2siold2siold2.png" // Rinjani-like
  },
  {
    id: 2,
    title: "Wisata Berbasis Komunitas",
    desc: "Temukan pengalaman lokal autentik langsung dari masyarakat Sembalun.",
    image: "https://i.ibb.co.com/sdGx67pP/Gemini-Generated-Image-8snn8d8snn8d8snn.png" // Coffee/Community
  },
  {
    id: 3,
    title: "Perjalanan Lebih Cerdas",
    desc: "Informasi cuaca, keamanan, dan rekomendasi wisata berbasis AI.",
    image: "https://i.ibb.co.com/b4Ph94R/Gemini-Generated-Image-tr75bctr75bctr75.png" // Smart/Tech
  },
  {
    id: 4,
    title: "Wisata yang Lebih Berkelanjutan",
    desc: "Lacak jejak hijau perjalananmu dan berkontribusi untuk alam.",
    image: "https://i.ibb.co.com/5gnQhTWV/Gemini-Generated-Image-fymkuifymkuifymk.png" // Green/Nature
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(curr => curr + 1);
    } else {
      navigate('/login');
    }
  };

  return (
    <PageWrapper className="h-screen w-full relative bg-light-bg overflow-hidden flex flex-col">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[currentSlide].id}
            src={slides[currentSlide].image}
            alt="Background"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-12 px-6">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
            {slides[currentSlide].title}
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            {slides[currentSlide].desc}
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          {/* Indicators */}
          <div className="flex space-x-2">
            {slides.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? "w-8 bg-accent" : "w-2 bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <AnimatedButton
            onClick={handleNext}
            className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight size={24} />
          </AnimatedButton>
        </div>
      </div>
    </PageWrapper>
  );
}
