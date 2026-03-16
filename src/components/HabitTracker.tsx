import { useState } from 'react';
import { ArrowLeft, Flame, TrendingUp, Calendar, Trophy, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Habit {
  id: string;
  name: string;
  streak: number;
  goal: number;
  completed: boolean[];
  color: string;
}

const HabitTracker = ({ onBack }: { onBack: () => void }) => {
  const [habits] = useState<Habit[]>([
    { id: '1', name: 'Uống 2L nước', streak: 12, goal: 1, completed: [true, true, true, false, true, true, true], color: 'text-blue-500' },
    { id: '2', name: 'Thiền buổi sáng', streak: 5, goal: 1, completed: [false, true, true, true, true, true, false], color: 'text-primary' },
    { id: '3', name: 'Đọc 30 trang sách', streak: 8, goal: 1, completed: [true, true, false, true, true, true, true], color: 'text-gold' },
  ]);

  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  return (
    <div className="flex flex-col h-screen max-w-[390px] mx-auto bg-background text-slate-800 font-sans relative atmospheric-glow">
      {/* Header */}
      <header className="p-8 pt-12 flex items-center justify-between relative z-10">
        <button onClick={onBack} className="p-2.5 glass-card rounded-xl hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">Thói quen</h1>
        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
          <TrendingUp className="w-5 h-5 text-gold" />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 relative z-10 scrollbar-hide">
        {/* Streak Stats */}
        <div className="grid grid-cols-2 gap-5 px-1">
          <div className="bg-white border border-slate-100 p-5 rounded-[24px] shadow-sm">
            <div className="flex items-center space-x-2.5 mb-3">
              <Flame className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Chuỗi</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">24 <span className="text-xs text-slate-400">Ngày</span></p>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-[24px] shadow-sm">
            <div className="flex items-center space-x-2.5 mb-3">
              <Trophy className="w-4 h-4 text-gold" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Kỷ lục</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">12 <span className="text-xs text-slate-400">Giải thưởng</span></p>
          </div>
        </div>

        {/* Habit List */}
        <div className="space-y-6 pb-32">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center space-x-2.5 px-2">
            <Calendar className="w-4 h-4 text-gold" />
            <span>Tiến độ tuần</span>
          </h2>

          {habits.map((habit) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 space-y-5 border-slate-100 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${habit.color.replace('text-', 'bg-')}`} />
                  <h3 className="font-semibold text-slate-800 text-[15px]">{habit.name}</h3>
                </div>
                <div className="flex items-center space-x-1.5 text-primary bg-primary/5 px-2.5 py-1 rounded-full border border-primary/10">
                  <Flame className="w-3 h-3" />
                  <span className="text-[10px] font-bold">{habit.streak}d</span>
                </div>
              </div>

              <div className="flex justify-between">
                {habit.completed.map((done, idx) => (
                  <div key={idx} className="flex flex-col items-center space-y-3">
                    <span className="text-[10px] font-bold text-slate-300">{days[idx]}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                      done 
                        ? `${habit.color.replace('text-', 'bg-')}/10 ${habit.color.replace('text-', 'border-')}/30` 
                        : 'bg-slate-50 border-slate-100'
                    }`}>
                      {done && <CheckCircle2 className={`w-4 h-4 ${habit.color}`} />}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;
