import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Send, Image as ImageIcon, Camera, Plus, MoreVertical, ShoppingBag, CheckCheck } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { PageWrapper } from '../components/ui/Motion';
import { MOCK_CHATS } from '../constants';

const ChatDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const chat = MOCK_CHATS.find(c => c.id === Number(id)) || MOCK_CHATS[0];
  
  const [messages, setMessages] = useState(chat.messages);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate shop reply
    setTimeout(() => {
      const reply = {
        id: messages.length + 2,
        text: "Baik kak, ada lagi yang bisa kami bantu?",
        sender: 'shop',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  return (
    <PageWrapper className="h-screen flex flex-col bg-[#2D1B19]">
      {/* Header */}
      <div className="bg-[#2D1B19] border-b border-[#FFE0B2]/10 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="p-1 hover:bg-[#FFE0B2]/10 rounded-full">
            <ChevronLeft size={24} className="text-[#FDFBF7]" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img src={chat.avatar} alt={chat.shopName} className="w-10 h-10 rounded-full object-cover border border-[#FFE0B2]/10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#2D1B19] rounded-full" />
            </div>
            <div>
              <h1 className="text-sm font-black text-[#FDFBF7] line-clamp-1">{chat.shopName}</h1>
              <p className="text-[10px] text-green-500 font-bold">Online</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-[#FFE0B2]/10 rounded-full text-[#D3A376]">
            <ShoppingBag size={20} />
          </button>
          <button className="p-2 hover:bg-[#FFE0B2]/10 rounded-full text-[#D3A376]">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        <div className="flex justify-center my-4">
          <span className="text-[10px] font-black text-[#D7CCC8]/40 bg-[#FFE0B2]/5 px-3 py-1 rounded-full uppercase tracking-widest border border-[#FFE0B2]/10">
            Hari Ini
          </span>
        </div>

        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] space-y-1`}>
              <div className={`p-4 rounded-2xl text-sm font-medium shadow-sm
                ${msg.sender === 'me' 
                  ? 'bg-[#D3A376] text-[#3E2522] rounded-tr-none' 
                  : 'bg-[#FFE0B2]/5 text-[#FDFBF7] rounded-tl-none border border-[#FFE0B2]/10'}
              `}>
                {msg.text}
              </div>
              <div className={`flex items-center space-x-1 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <span className="text-[9px] text-[#D7CCC8]/40 font-bold">{msg.time}</span>
                {msg.sender === 'me' && <CheckCheck size={12} className="text-[#D3A376]" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-[#2D1B19] p-4 border-t border-[#FFE0B2]/10">
        {/* Quick Actions */}
        <div className="flex space-x-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
          {["Apakah ready?", "Bisa kurang?", "Kapan dikirim?", "Terima kasih"].map(text => (
            <button
              key={text}
              onClick={() => setInputText(text)}
              className="whitespace-nowrap px-4 py-2 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-full text-[10px] font-bold text-[#D7CCC8]/60 hover:bg-[#FFE0B2]/10 transition-colors"
            >
              {text}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <button className="p-2 text-[#D7CCC8]/40 hover:text-[#D3A376] transition-colors">
            <Plus size={24} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ketik pesan..."
              className="w-full h-12 bg-[#FFE0B2]/5 border border-[#FFE0B2]/10 rounded-2xl px-4 pr-12 text-sm font-medium text-[#FDFBF7] focus:outline-none focus:border-[#D3A376]/30 transition-all placeholder-[#D7CCC8]/20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2">
              <button className="p-1 text-[#D7CCC8]/40 hover:text-[#D7CCC8]/60">
                <ImageIcon size={20} />
              </button>
            </div>
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-3 rounded-2xl transition-all
              ${inputText.trim() ? 'bg-[#D3A376] text-[#3E2522] shadow-lg shadow-[#D3A376]/20' : 'bg-[#FFE0B2]/5 text-[#D7CCC8]/20 border border-[#FFE0B2]/10'}
            `}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ChatDetail;
