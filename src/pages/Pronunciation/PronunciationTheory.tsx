import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import pronunciationData from '@/src/data/pronunciation.json';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';

export default function PronunciationTheory() {
  const categories = [
    { id: 's_es', title: 'Phát âm s/es' },
    { id: 'ed', title: 'Phát âm ed' },
    { id: 'word_stress', title: 'Trọng âm' }
  ];
  
  const [activeTab, setActiveTab] = useState(categories[0].id);

  const activeRules = (pronunciationData as any)[activeTab];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-deep-blue mb-2">Phát âm</h1>
          <p className="text-blue-400 font-bold">Luyện phát âm chuẩn để tự tin giao tiếp!</p>
        </div>
        <Link to="/pronunciation/quiz">
          <Button variant="yellow" size="lg" className="gap-2">
            <Gamepad2 size={24} />
            Luyện tập ngay
          </Button>
        </Link>
      </header>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-6 py-3 rounded-2xl font-black transition-all ${
              activeTab === cat.id 
              ? 'bg-deep-blue text-white shadow-lg shadow-blue-200' 
              : 'bg-white text-blue-600 hover:bg-blue-50 border-2 border-blue-50'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeRules.map((rule: any) => (
              <div key={rule.id}>
                <Card className="p-6 flex flex-col h-full hover:shadow-xl transition-shadow border-2 border-blue-50">
                  <div className="mb-4">
                    <h3 className="text-xl font-black text-slate-800 mb-2 flex items-center gap-2">
                      <ChevronRight className="text-deep-blue" size={20} />
                      {rule.title}
                    </h3>
                    <p className="text-slate-600 font-bold leading-relaxed">
                      {rule.rule}
                    </p>
                  </div>

                  <div className="mt-auto space-y-4">
                    <div className="bg-blue-50 p-4 rounded-2xl">
                      <p className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2">Ví dụ</p>
                      <div className="flex flex-wrap gap-2">
                        {rule.examples.map((ex: string) => (
                          <span key={ex} className="px-3 py-1 bg-white rounded-lg text-sm font-black text-deep-blue shadow-sm">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {rule.note && (
                      <div className="bg-soft-pink p-4 rounded-2xl border border-pink-100">
                        <p className="text-xs font-black text-deep-pink uppercase tracking-widest mb-1">Ghi chú</p>
                        <p className="text-sm text-slate-700 font-bold italic">{rule.note}</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
