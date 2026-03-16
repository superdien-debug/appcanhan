import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatAssistant from './components/ChatAssistant';
import TaskDashboard from './components/TaskDashboard';
import HabitTracker from './components/HabitTracker';
import BrainCenter from './components/BrainCenter';
import { Sparkles, Calendar, ListTodo, MessageSquare, ChevronRight, CheckCircle2, Clock, MoreHorizontal, Brain } from 'lucide-react';

const App = () => {
  const [view, setView] = useState<'home' | 'chat' | 'tasks' | 'habits' | 'brain'>('home');

  const today = new Date().toLocaleDateString('vi-VN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="bg-background text-slate-800 transition-colors duration-500 min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-[390px] mx-auto min-h-screen relative overflow-hidden font-sans atmospheric-glow"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[80px] rounded-full" />
            
            <main className="p-8 pt-12 space-y-8 relative z-10">
              {/* Header Section */}
              <header className="flex justify-between items-start">
                <div className="space-y-1">
                  <motion.h1 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl font-bold tracking-tight text-primary"
                  >
                    Nhiệm vụ
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-400 text-[10px] font-bold uppercase tracking-widest"
                  >
                    {today}
                  </motion.p>
                </div>
                <button className="text-slate-400 hover:text-primary transition-colors">
                  <MoreHorizontal className="w-6 h-6" />
                </button>
              </header>

              {/* Daily Wisdom Card */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 relative overflow-hidden group shadow-sm hover:shadow-md border-slate-100"
              >
                <div className="absolute top-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Sparkles className="w-10 h-10 text-gold" />
                </div>
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Cảm hứng mỗi ngày</p>
                <blockquote className="text-xl font-medium leading-relaxed text-slate-800">
                  "Bí quyết của sự thành công là bắt đầu ngay bây giờ."
                </blockquote>
                <p className="text-gold text-sm mt-6 font-semibold cursor-default">— Mark Twain</p>
              </motion.section>

              {/* Stats Section */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-3 px-2"
              >
                <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                <span className="text-slate-600 text-sm font-medium">Bạn còn 3 nhiệm vụ cần hoàn thành hôm nay.</span>
              </motion.div>

              {/* Today's Plan Preview */}
              <section className="space-y-6">
                <div className="flex justify-between items-center px-2">
                  <h2 className="text-xl font-bold text-slate-800">Kế hoạch hôm nay</h2>
                  <button className="text-primary text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                    Xem tất cả <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4 pb-32">
                  {[
                    { title: "Gửi bản đề xuất cho khách", time: "16:00", priority: "Cao" },
                    { title: "Xem báo cáo phân tích tuần", time: "18:30", priority: "Vừa" },
                    { title: "Mua thực phẩm nấu bữa tối", time: "20:00", priority: "Thấp" }
                  ].map((task, idx) => (
                    <motion.div
                      key={task.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + (idx * 0.1) }}
                      className="glass-card p-5 flex items-center justify-between group hover:border-primary/20 cursor-pointer"
                    >
                      <div className="flex items-center space-x-5">
                        <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-transparent group-hover:text-primary/40 transition-colors" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800 text-[15px]">{task.title}</h3>
                          <div className="flex items-center space-x-1.5 mt-1">
                            <Clock className="w-3.5 h-3.5 text-gold" />
                            <span className="text-[11px] text-slate-400 font-medium">{task.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter border ${
                        task.priority === 'Cao' ? 'bg-primary/5 text-primary border-primary/20' :
                        task.priority === 'Vừa' ? 'bg-gold/5 text-gold border-gold/20' :
                        'bg-slate-50 text-slate-400 border-slate-200'
                      }`}>
                        {task.priority}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </main>

            {/* Navigation (Tibetan Style) */}
            <div className="fixed bottom-8 left-6 right-6 z-50">
              <nav className="h-20 bg-white/80 backdrop-blur-xl border border-slate-200 rounded-[32px] flex justify-between items-center px-4 shadow-xl nav-glow">
                <button 
                  onClick={() => setView('habits')}
                  className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                >
                  <Calendar className="w-6 h-6" />
                </button>
                <button 
                  onClick={() => setView('brain')}
                  className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-gold transition-colors"
                >
                  <Brain className="w-6 h-6" />
                </button>
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/10 blur-xl rounded-2xl" />
                  <button 
                    onClick={() => setView('tasks')}
                    className="relative w-16 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg active:scale-95 transition-transform"
                  >
                    <ListTodo className="w-7 h-7" />
                  </button>
                </div>
                <button 
                  onClick={() => setView('chat')}
                  className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-gold transition-colors"
                >
                  <MessageSquare className="w-6 h-6" />
                </button>
                <div className="w-12 h-12" /> {/* Spacer or extra slot */}
              </nav>
            </div>
          </motion.div>
        ) : view === 'chat' ? (
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 390 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 390 }}
          >
            <ChatAssistant onBack={() => setView('home')} />
          </motion.div>
        ) : view === 'tasks' ? (
          <motion.div
            key="tasks"
            initial={{ opacity: 0, y: 390 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 390 }}
          >
            <TaskDashboard onBack={() => setView('home')} />
          </motion.div>
        ) : view === 'habits' ? (
          <motion.div
            key="habits"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <HabitTracker onBack={() => setView('home')} />
          </motion.div>
        ) : (
          <motion.div
            key="brain"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
          >
            <BrainCenter onBack={() => setView('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
