import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, ChevronRight, Info, Lightbulb, BookOpen, Star, Sparkles, Target, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import grammarData from '@/src/data/grammar.json';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';

export default function LanguageFocusTheory() {
  const [activeTab, setActiveTab] = useState('tenses');
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(grammarData.tenses[0].id);

  const tabs = [
    { id: 'tenses', name: 'Các thì & Động từ', icon: <Zap size={18} /> },
    { id: 'structures', name: 'Cấu trúc câu', icon: <Target size={18} /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-gradient-to-r from-blue-600 to-blue-800 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-yellow-300 animate-pulse" size={24} />
            <span className="text-blue-100 font-black uppercase tracking-widest text-xs">Học tập vui vẻ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">Ngữ pháp Tiếng Anh</h1>
          <p className="text-blue-50 font-bold text-lg opacity-90">Nắm vững cấu trúc câu để viết và nói tốt hơn!</p>
        </div>
        <Link to="/grammar/quiz" className="relative z-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="yellow" size="lg" className="gap-2 h-16 px-8 rounded-2xl text-xl shadow-lg hover:shadow-yellow-200">
              <Gamepad2 size={28} />
              Luyện tập ngay
            </Button>
          </motion.div>
        </Link>
        {/* Decorative elements */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
      </header>

      <div className="flex flex-wrap gap-3 mb-10">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedStructureId(tab.id === 'tenses' ? grammarData.tenses[0].id : grammarData.sentence_structures[0].id);
            }}
            className={`px-8 py-4 rounded-2xl font-black transition-all flex items-center gap-3 text-lg ${
              activeTab === tab.id 
              ? 'bg-deep-blue text-white shadow-xl shadow-blue-200 scale-105' 
              : 'bg-white text-blue-600 hover:bg-blue-50 border-2 border-blue-100'
            }`}
          >
            {tab.icon}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar List */}
        <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[70vh] p-4 bg-blue-50/50 rounded-[2rem] border-2 border-blue-100 no-scrollbar lg:custom-scrollbar scroll-smooth">
          {(activeTab === 'tenses' ? grammarData.tenses : grammarData.sentence_structures).map((item: any) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 5 }}
              onClick={() => setSelectedStructureId(item.id)}
              className={`flex-shrink-0 lg:w-full text-left p-4 lg:p-5 rounded-2xl font-black transition-all border-2 flex items-center justify-between group ${
                selectedStructureId === item.id
                ? 'bg-white text-deep-blue border-deep-blue shadow-lg shadow-blue-50'
                : 'bg-white/50 text-slate-500 border-transparent hover:border-blue-200 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-3 lg:gap-4">
                <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center text-xs lg:text-sm ${
                  selectedStructureId === item.id ? 'bg-blue-100 text-deep-blue' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-50'
                }`}>
                  {item.id.replace(/[a-z]/g, '')}
                </div>
                <span className="text-base lg:text-lg whitespace-nowrap lg:whitespace-normal">{item.title}</span>
              </div>
              <ChevronRight size={20} className={`hidden lg:block ${selectedStructureId === item.id ? 'text-deep-blue' : 'text-slate-300'}`} />
            </motion.button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {(() => {
              const data = activeTab === 'tenses' 
                ? grammarData.tenses.find(t => t.id === selectedStructureId)
                : grammarData.sentence_structures.find(s => s.id === selectedStructureId);
              
              if (!data) return (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-[2rem] border-4 border-dashed border-blue-100">
                  <div className="bg-blue-50 p-8 rounded-full mb-6">
                    <BookOpen size={64} className="text-blue-200" />
                  </div>
                  <h3 className="text-2xl font-black text-blue-400 mb-2">Chọn một bài học</h3>
                  <p className="text-blue-400 font-bold">Chọn từ danh sách bên trái để bắt đầu khám phá nhé!</p>
                </div>
              );

              return (
                <motion.div
                  key={data.id}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="space-y-6"
                >
                  {/* Title Card */}
                  <motion.div variants={itemVariants}>
                    <Card className="p-8 border-none bg-white shadow-xl shadow-blue-100 rounded-[2rem] relative overflow-hidden">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-blue-100 text-deep-blue p-4 rounded-2xl">
                          <Star size={32} fill="currentColor" />
                        </div>
                        <div>
                          <h2 className="text-4xl font-black text-slate-900">{data.title}</h2>
                          <div className="flex items-center gap-2 text-deep-blue font-black">
                            <Sparkles size={16} />
                            <span>Bài học thú vị hôm nay</span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
                    </Card>
                  </motion.div>

                  {/* Bento Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Usage / Meaning */}
                    <motion.div variants={itemVariants} className="md:col-span-2">
                      <div className="bg-soft-blue p-8 rounded-[2rem] border-2 border-blue-100 h-full">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-deep-blue text-white p-2 rounded-lg">
                            <Info size={20} />
                          </div>
                          <h3 className="text-xl font-black text-deep-blue">Cách dùng & Ý nghĩa</h3>
                        </div>
                        <p className="text-slate-800 font-bold text-xl leading-relaxed">
                          {(data as any).usage || (data as any).meaning_vi}
                        </p>
                      </div>
                    </motion.div>

                    {/* Form / Pattern */}
                    <motion.div variants={itemVariants} className="md:col-span-2">
                      <div className="bg-slate-900 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="bg-deep-pink text-white p-2 rounded-lg">
                            <Zap size={20} />
                          </div>
                          <h3 className="text-xl font-black text-white">Công thức (Form)</h3>
                        </div>
                        <div className="font-mono text-2xl md:text-3xl text-pink-400 font-black tracking-tight break-words">
                          {(data as any).form || (data as any).pattern}
                        </div>
                        <div className="absolute right-4 bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
                          <Zap size={120} className="text-white" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Signal Words (if any) */}
                    {(data as any).signal_words && (
                      <motion.div variants={itemVariants}>
                        <div className="bg-amber-50 p-8 rounded-[2rem] border-2 border-amber-100 h-full">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="bg-amber-500 text-white p-2 rounded-lg">
                              <Sparkles size={20} />
                            </div>
                            <h3 className="text-xl font-black text-amber-900">Dấu hiệu nhận biết</h3>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {(data as any).signal_words.split(',').map((word: string) => (
                              <span key={word} className="bg-white px-4 py-2 rounded-xl text-sm font-black text-amber-600 border-2 border-amber-100 shadow-sm">
                                {word.trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Example */}
                    <motion.div variants={itemVariants} className={(data as any).signal_words ? "" : "md:col-span-2"}>
                      <div className="bg-soft-pink p-8 rounded-[2rem] border-2 border-pink-100 h-full">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-deep-pink text-white p-2 rounded-lg">
                            <Lightbulb size={20} />
                          </div>
                          <h3 className="text-xl font-black text-deep-pink">Ví dụ minh họa</h3>
                        </div>
                        <div className="relative">
                          <span className="absolute -left-4 -top-2 text-4xl text-pink-400/30 font-serif">"</span>
                          <p className="text-slate-800 font-black italic text-2xl relative z-10 pl-2">
                            {data.example}
                          </p>
                          <span className="absolute -right-2 bottom-0 text-4xl text-pink-400/30 font-serif">"</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Note */}
                    {data.note && (
                      <motion.div variants={itemVariants} className="md:col-span-2">
                        <div className="bg-rose-50 p-8 rounded-[2rem] border-2 border-rose-100">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="bg-rose-500 text-white p-2 rounded-lg">
                              <Info size={20} />
                            </div>
                            <h3 className="text-xl font-black text-rose-900">Ghi chú nhỏ</h3>
                          </div>
                          <p className="text-rose-800 font-bold text-lg">{data.note}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
