import { useState, useRef, useEffect } from 'react';
import { Send, ArrowLeft, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenerativeAI } from "@google/generative-ai";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const ChatAssistant = ({ onBack }: { onBack: () => void }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Chào bạn! Tôi là Personal Chief of Staff của bạn. Hôm nay tôi có thể giúp gì cho bạn?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userContent = input;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Inclusion of User-provided training instructions from Brain Center
      const userInstructions = localStorage.getItem('assistant_training') || "";
      const baseSystemInstruction = "Bạn là một Trợ lý cá nhân (Personal Chief of Staff) tinh tế và thông minh trong ứng dụng 'AppCáNhân'. Bạn có nhiệm vụ giúp người dùng lập kế hoạch, quản lý công việc và duy trì thói quen. Hãy phản hồi ngắn gọn, chuyên nghiệp nhưng vẫn thân thiện. Sử dụng tiếng Việt làm ngôn ngữ chính.";
      
      const fullSystemInstruction = userInstructions 
        ? `${baseSystemInstruction}\n\nĐÂY LÀ CHỈ DẪN BỔ SUNG TỪ NGƯỜI DÙNG ĐỂ BẠN PHỤC VỤ HỌ TỐT HƠN:\n${userInstructions}`
        : baseSystemInstruction;

      const conversationHistory = messages
        .filter(m => m.id !== 'welcome') 
        .map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        }));

      // Update model with combined instructions
      const modelWithTraining = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        systemInstruction: fullSystemInstruction
      });

      const chat = modelWithTraining.startChat({
        history: conversationHistory,
      });

      const result = await chat.sendMessage(userContent);
      const response = await result.response;
      const text = response.text();

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Xin lỗi, đã có lỗi xảy ra khi kết nối với bộ não AI. Bạn vui lòng kiểm tra lại API Key hoặc kết nối mạng nhé!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-[390px] mx-auto bg-background text-slate-800 font-sans relative atmospheric-glow">
      {/* Header */}
      <header className="p-8 pt-12 flex items-center justify-between relative z-10">
        <button onClick={onBack} className="p-2.5 glass-card rounded-xl hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-xl font-bold text-slate-800">Trợ lý AI</h1>
          <div className="flex items-center space-x-1.5">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Sẵn sàng</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
          <Sparkles className="w-5 h-5 text-gold" />
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-end space-x-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                  msg.role === 'user' ? 'bg-primary/10 border-primary/20' : 'bg-gold/10 border-gold/20'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-primary" /> : <Bot className="w-4 h-4 text-gold" />}
                </div>
                <div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-br-none shadow-glow-red' 
                      : 'bg-white border border-slate-100 text-slate-800 rounded-bl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <p className={`text-[10px] text-slate-400 mt-1.5 font-medium ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-center space-x-3 bg-white border border-slate-100 p-4 rounded-2xl rounded-bl-none shadow-sm">
                <Loader2 className="w-4 h-4 text-gold animate-spin" />
                <span className="text-xs text-slate-400 font-medium">Assistant đang nghĩ...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <footer className="p-6 pb-10 relative z-10">
        <div className="bg-white px-2 py-2 flex items-center space-x-2 border border-slate-200 rounded-[24px] shadow-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Nói gì đó..."
            className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-slate-300"
            disabled={isLoading}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3.5 bg-primary text-white rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-md"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatAssistant;
