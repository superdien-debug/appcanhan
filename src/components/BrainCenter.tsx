import { useState, useEffect } from 'react';
import { Brain, Cpu, Database, GraduationCap, ArrowLeft, Check, Sparkles, Zap, ShieldCheck, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BrainCenter = ({ onBack }: { onBack: () => void }) => {
  const [trainingText, setTrainingText] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'brain' | 'skill' | 'training'>('brain');

  useEffect(() => {
    const savedInstructions = localStorage.getItem('assistant_training');
    if (savedInstructions) {
      setTrainingText(savedInstructions);
    }
  }, []);

  const handleSaveTraining = () => {
    localStorage.setItem('assistant_training', trainingText);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const skills = [
    { name: 'Quản lý công việc', desc: 'Lập kế hoạch & theo dõi công việc', active: true, icon: Zap },
    { name: 'Theo dõi thói quen', desc: 'Xây dựng thói quen khoa học', active: true, icon: ShieldCheck },
    { name: 'Bộ não AI', desc: 'Phản hồi thông minh & linh hoạt', active: true, icon: Brain },
    { name: 'Bộ nhớ', desc: 'Ghi nhớ sở thích & lịch sử', active: false, icon: History },
  ];

  const stats = [
    { label: 'Mô hình', value: 'Gemini 2.5 Flash' },
    { label: 'Trí tuệ', value: '98/100' },
    { label: 'Độ trễ', value: '0.4 giây' },
    { label: 'Bộ nhớ dùng', value: '1.2 MB' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-[390px] mx-auto bg-background text-slate-800 font-sans relative atmospheric-glow">
      {/* Header */}
      <header className="p-8 pt-12 flex items-center justify-between relative z-10">
        <button onClick={onBack} className="p-2.5 glass-card rounded-xl hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-xl font-bold text-slate-800 text-center">Trung tâm Não bộ</h1>
          <div className="flex items-center space-x-1.5 justify-center">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Đang tối ưu</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
          <Cpu className="w-5 h-5 text-primary" />
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="px-6 flex space-x-2 relative z-10 mb-6">
        {[
          { id: 'brain', label: 'Cốt lõi', icon: Brain },
          { id: 'skill', label: 'Kỹ năng', icon: Zap },
          { id: 'training', label: 'Huấn luyện', icon: GraduationCap },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-2xl text-xs font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-primary text-white shadow-glow-red' 
                : 'bg-white border border-slate-100 text-slate-400'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 relative z-10 space-y-6 scrollbar-hide">
        <AnimatePresence mode="wait">
          {activeTab === 'brain' && (
            <motion.div
              key="brain"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card p-4 rounded-3xl border border-slate-50">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-lg font-bold text-slate-800">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Data Visualization Mock */}
              <div className="glass-card p-6 rounded-[32px] border border-slate-50 bg-gradient-to-br from-white to-slate-50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Database className="w-5 h-5 text-gold" />
                    <h3 className="font-bold text-sm">Kết nối Thần kinh</h3>
                  </div>
                  <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                </div>
                <div className="h-24 flex items-end justify-between space-x-1 px-2">
                  {[40, 70, 45, 90, 65, 80, 50, 95, 60, 85].map((val, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${val}%` }}
                      transition={{ delay: i * 0.05 }}
                      className="w-full bg-primary/20 rounded-t-sm"
                    />
                  ))}
                </div>
                <p className="text-[10px] text-center text-slate-400 mt-4 font-medium uppercase">Đang xử lý dữ liệu thời gian thực</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'skill' && (
            <motion.div
              key="skill"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {skills.map((skill) => (
                <div key={skill.name} className="glass-card p-5 rounded-[28px] flex items-center justify-between border border-slate-50">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${skill.active ? 'bg-gold/10 text-gold' : 'bg-slate-100 text-slate-300'}`}>
                      <skill.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-sm ${skill.active ? 'text-slate-800' : 'text-slate-400'}`}>{skill.name}</h4>
                      <p className="text-[11px] text-slate-400 font-medium">{skill.desc}</p>
                    </div>
                  </div>
                  <div className={`w-10 h-6 rounded-full relative p-1 transition-colors ${skill.active ? 'bg-primary' : 'bg-slate-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${skill.active ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'training' && (
            <motion.div
              key="training"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 rounded-[32px] border border-primary/10 bg-white">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-800">Cá nhân hóa trợ lý</h3>
                    <p className="text-[11px] text-slate-400 font-medium">Dạy trợ lý về sở thích và quy tắc của bạn</p>
                  </div>
                </div>
                
                <textarea
                  value={trainingText}
                  onInput={(e) => setTrainingText((e.target as HTMLTextAreaElement).value)}
                  placeholder="Ví dụ: 
- Hãy gọi tôi là Sếp.
- Luôn ưu tiên công việc vào buổi sáng.
- Nhắc nhở tôi uống nước sau mỗi 2 tiếng..."
                  className="w-full h-40 bg-slate-50 rounded-2xl p-4 text-xs text-slate-600 border border-slate-100 focus:border-primary/30 focus:ring-0 outline-none resize-none placeholder:text-slate-300"
                />

                <button
                  onClick={handleSaveTraining}
                  className={`w-full mt-4 py-4 rounded-2xl flex items-center justify-center space-x-2 font-bold text-sm transition-all ${
                    isSaved ? 'bg-green-500 text-white' : 'bg-primary text-white shadow-glow-red hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Đã cập nhật bộ não!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Lưu kiến thức mới</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-gold/5 border border-gold/10 p-5 rounded-3xl">
                <p className="text-[11px] text-gold font-bold uppercase tracking-wider mb-2">Lời khuyên</p>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  Bạn càng cung cấp nhiều chi tiết về phong cách làm việc của mình, Gemini càng có khả năng hỗ trợ bạn chính xác hơn.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BrainCenter;
