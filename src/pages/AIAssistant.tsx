import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageWrapper, AnimatedButton, AliveIcon } from '../components/ui/Motion';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function AIAssistant() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Halo! Saya BATOURTA AI. Ada yang bisa saya bantu untuk rencana perjalananmu di Sembalun hari ini?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulated AI Response logic (No API needed)
    setTimeout(() => {
      let aiText = "";
      const lowerInput = userMessage.text.toLowerCase();

      if (lowerInput.includes("rekomendasi") || lowerInput.includes("wisata") || lowerInput.includes("jalan")) {
        aiText = "Untuk wisata di Sembalun, saya sangat merekomendasikan Bukit Pergasingan untuk sunrise, Desa Adat Beleq untuk wisata budaya, dan petik stroberi di agrowisata lokal. Mau saya buatkan rincian biayanya?";
      } else if (lowerInput.includes("makan") || lowerInput.includes("kuliner") || lowerInput.includes("lapar")) {
        aiText = "Kuliner khas Sembalun yang wajib dicoba adalah Ayam Taliwang khas lereng Rinjani, Kopi Sembalun, dan berbagai olahan stroberi segar. Ada beberapa resto populer di dekat Rest Area Sembalun yang sangat enak!";
      } else if (lowerInput.includes("cuaca") || lowerInput.includes("dingin") || lowerInput.includes("suhu")) {
        aiText = "Cuaca di Sembalun saat ini cukup dingin, berkisar antara 15-22 derajat Celcius. Pastikan membawa jaket tebal ya! Apakah kamu berencana mendaki Rinjani juga dalam waktu dekat?";
      } else if (lowerInput.includes("shuttle") || lowerInput.includes("transport") || lowerInput.includes("kendaraan")) {
        aiText = "Kamu bisa menggunakan layanan Batur Jalan Shuttle untuk transportasi yang nyaman. Ada rute dari Bandara LOP langsung ke Sembalun dengan armada Hiace Luxury. Mau cek jadwalnya sekarang?";
      } else if (lowerInput.includes("halo") || lowerInput.includes("hi") || lowerInput.includes("pagi") || lowerInput.includes("siang")) {
        aiText = "Halo juga! Senang bisa menyapamu. Ada yang bisa saya bantu untuk membuat perjalananmu di Sembalun jadi lebih berkesan hari ini?";
      } else if (lowerInput.includes("terima kasih") || lowerInput.includes("thanks")) {
        aiText = "Sama-sama! Senang bisa membantu. Jangan ragu untuk bertanya lagi jika butuh info lain tentang Sembalun ya. Selamat berwisata!";
      } else {
        aiText = "Wah, pertanyaan yang menarik! Sembalun memang punya banyak hal unik. Selain alamnya yang indah, budaya Sasak di sini juga sangat kental. Ada hal spesifik lain yang ingin kamu ketahui tentang penginapan atau rute pendakian?";
      }

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiText,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <PageWrapper className="h-screen w-full flex flex-col bg-gradient-to-br from-[#2D1B19] to-[#3E2522] relative overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between bg-[#FFE0B2]/10 backdrop-blur-md border-b border-[#FFE0B2]/10 z-20">
        <AnimatedButton onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-[#FFE0B2]/10 flex items-center justify-center hover:bg-[#FFE0B2]/20 transition-colors shadow-sm">
          <ChevronLeft size={24} className="text-[#FDFBF7]" />
        </AnimatedButton>
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold text-[#FDFBF7] flex items-center">
            BATOURTA AI <AliveIcon icon={Sparkles} className="ml-1 text-[#D3A376] w-4 h-4" />
          </h1>
          <span className="text-xs text-[#D7CCC8] flex items-center">
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-500 mr-1 shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
            /> 
            Online
          </span>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 z-10 no-scrollbar pb-24">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#D3A376] text-[#3E2522] rounded-tr-none shadow-md shadow-[#D3A376]/20'
                    : 'bg-[#FFE0B2]/10 backdrop-blur-md text-[#FDFBF7] border border-[#FFE0B2]/10 rounded-tl-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-[#FFE0B2]/10 backdrop-blur-md p-4 rounded-2xl rounded-tl-none border border-[#FFE0B2]/10 flex space-x-2 shadow-sm">
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                className="w-2 h-2 bg-[#D7CCC8]/50 rounded-full" 
              />
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                className="w-2 h-2 bg-[#D7CCC8]/50 rounded-full" 
              />
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                className="w-2 h-2 bg-[#D7CCC8]/50 rounded-full" 
              />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#2D1B19]/80 backdrop-blur-xl border-t border-[#FFE0B2]/10 z-20">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tanya tentang Sembalun..."
            className="flex-1 h-12 rounded-2xl bg-[#FFE0B2]/10 border border-[#FFE0B2]/10 px-4 focus:outline-none focus:ring-2 focus:ring-[#D3A376]/50 text-[#FDFBF7] placeholder:text-[#D7CCC8]/50 shadow-inner"
          />
          <AnimatedButton
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 rounded-2xl bg-[#D3A376] text-[#3E2522] flex items-center justify-center shadow-lg hover:bg-[#D3A376]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </AnimatedButton>
        </div>
      </div>
    </PageWrapper>
  );
}
