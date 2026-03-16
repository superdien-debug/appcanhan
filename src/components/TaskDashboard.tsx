import { useState } from 'react';
import { ArrowLeft, Plus, Filter, MoreHorizontal, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Task {
  id: string;
  title: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'pending' | 'completed';
  category: string;
}

const TaskDashboard = ({ onBack }: { onBack: () => void }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Gửi bản đề xuất cho khách', deadline: 'Hôm nay 16:00', priority: 'High', status: 'pending', category: 'Công việc' },
    { id: '2', title: 'Xem báo cáo phân tích tuần', deadline: 'Hôm nay 18:30', priority: 'Medium', status: 'pending', category: 'Phân tích' },
    { id: '3', title: 'Mua thực phẩm nấu bữa tối', deadline: 'Hôm nay 20:00', priority: 'Low', status: 'pending', category: 'Cá nhân' },
    { id: '4', title: 'Tập thể dục buổi sáng', deadline: 'Hoàn thành', priority: 'Medium', status: 'completed', category: 'Sức khỏe' },
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
    ));
  };

  return (
    <div className="flex flex-col h-screen max-w-[390px] mx-auto bg-background text-slate-800 font-sans relative atmospheric-glow">
      {/* Header */}
      <header className="p-8 pt-12 flex items-center justify-between relative z-10">
        <button onClick={onBack} className="p-2.5 glass-card rounded-xl hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">Công việc</h1>
        <button className="p-2.5 glass-card rounded-xl hover:bg-slate-50 transition-colors">
          <Filter className="w-5 h-5 text-slate-400" />
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 relative z-10 scrollbar-hide">
        {/* Summary Chips */}
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide px-2">
          <div className="bg-primary/5 border border-primary/20 px-5 py-2.5 rounded-2xl flex items-center space-x-2 shrink-0 shadow-sm">
            <span className="text-xs font-bold text-primary tracking-wide">Tất cả</span>
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">12</span>
          </div>
          <div className="bg-white border border-slate-100 px-5 py-2.5 rounded-2xl flex items-center space-x-2 shrink-0 shadow-sm">
            <span className="text-xs font-bold text-slate-500 tracking-wide">Cá nhân</span>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-lg">4</span>
          </div>
          <div className="bg-white border border-slate-100 px-5 py-2.5 rounded-2xl flex items-center space-x-2 shrink-0 shadow-sm">
            <span className="text-xs font-bold text-slate-500 tracking-wide">Công việc</span>
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-lg">8</span>
          </div>
        </div>

        {/* Task Groups */}
        <div className="space-y-8 pb-32">
          <section className="space-y-5">
            <div className="flex items-center space-x-2.5 px-2">
              <Clock className="w-4 h-4 text-gold" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Sắp tới</h2>
            </div>
            
            <div className="space-y-4">
              <AnimatePresence>
                {tasks.filter(t => t.status === 'pending').map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="glass-card p-5 flex items-center justify-between group cursor-pointer hover:border-primary/20 shadow-sm"
                  >
                    <div className="flex items-center space-x-5">
                      <button 
                        onClick={() => toggleTask(task.id)}
                        className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-primary/50 transition-colors"
                      >
                        <div className="w-5 h-5 rounded-full border border-slate-200 flex items-center justify-center">
                           <span className="text-[10px] text-transparent group-hover:text-primary transition-colors">✓</span>
                        </div>
                      </button>
                      <div>
                        <h3 className="text-[15px] font-semibold text-slate-800">{task.title}</h3>
                        <p className="text-[11px] text-slate-400 font-medium mt-1">{task.deadline}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter border ${
                        task.priority === 'High' ? 'bg-primary/5 text-primary border-primary/20' :
                        task.priority === 'Medium' ? 'bg-gold/5 text-gold border-gold/20' :
                        'bg-slate-50 text-slate-400 border-slate-200'
                      }`}>
                        {task.priority === 'High' ? 'Cao' : task.priority === 'Medium' ? 'Vừa' : 'Thấp'}
                      </div>
                      <MoreHorizontal className="w-5 h-5 text-slate-300" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          <section className="space-y-5 opacity-60">
            <div className="flex items-center space-x-2.5 px-2">
              <CheckCircle2 className="w-4 h-4 text-slate-400" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Đã xong</h2>
            </div>
            
            <div className="space-y-4">
              {tasks.filter(t => t.status === 'completed').map((task) => (
                <div
                  key={task.id}
                  className="glass-card p-5 flex items-center justify-between border-slate-100 bg-slate-50/30 shadow-none"
                >
                  <div className="flex items-center space-x-5">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-semibold line-through text-slate-400">{task.title}</h3>
                      <p className="text-[11px] text-slate-300 font-medium mt-1">{task.deadline}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Add Button */}
      <div className="fixed bottom-32 right-8 z-50">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-white border border-slate-200 text-primary rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
        >
          <Plus className="w-8 h-8" />
        </motion.button>
      </div>
    </div>
  );
};

export default TaskDashboard;
