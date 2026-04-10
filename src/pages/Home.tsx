import { Link } from 'react-router-dom';
import { Book, Mic, Brain, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '@/src/components/common/Card';
import { useProgress } from '@/src/hooks/useProgress';

export default function Home() {
  const { scores } = useProgress();

  const modules = [
    {
      id: 'vocabulary',
      title: 'Từ vựng',
      enTitle: 'Vocabulary',
      icon: Book,
      color: 'bg-deep-blue',
      path: '/vocabulary',
      description: 'Học từ mới qua hình ảnh và âm thanh'
    },
    {
      id: 'pronunciation',
      title: 'Phát âm',
      enTitle: 'Pronunciation',
      icon: Mic,
      color: 'bg-yellow-400',
      path: '/pronunciation',
      description: 'Luyện phát âm chuẩn bản xứ'
    },
    {
      id: 'grammar',
      title: 'Ngữ pháp',
      enTitle: 'Language Focus',
      icon: Brain,
      color: 'bg-deep-pink',
      path: '/grammar',
      description: 'Nắm vững cấu trúc câu và các thì'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block mb-4"
        >
          <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase">
            Grade 5 • A1 Level
          </span>
        </motion.div>
        <h1 className="text-5xl sm:text-6xl font-black text-deep-blue mb-4 tracking-tight">
          A1 English Builder
        </h1>
        <p className="text-xl text-blue-400 font-bold">
          Chào mừng các bạn đến với thế giới tiếng Anh thú vị!
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((module, index) => {
          const Icon = module.icon;
          const score = scores[module.id] || 0;

          return (
            <motion.div
              key={module.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={module.path}>
                <Card className="h-full flex flex-col items-center text-center p-8 group overflow-hidden relative border-2 border-transparent hover:border-blue-200 transition-colors">
                  <div className={`w-24 h-24 ${module.color} rounded-3xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-xl`}>
                    <Icon size={48} />
                  </div>
                  <h2 className="text-3xl font-black text-slate-800 mb-2">{module.title}</h2>
                  <p className="text-slate-500 font-black mb-4 uppercase tracking-widest text-xs">{module.enTitle}</p>
                  <p className="text-slate-600 font-medium mb-6">{module.description}</p>
                  
                  <div className="mt-auto w-full">
                    <div className="flex items-center justify-between text-sm font-bold text-slate-900 mb-2">
                      <span>Tiến độ</span>
                      <span className="flex items-center gap-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        {score}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-blue-50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        className={`h-full ${module.color}`}
                      />
                    </div>
                  </div>

                  {/* Decorative background shape */}
                  <div className={`absolute -right-8 -bottom-8 w-32 h-32 ${module.color} opacity-5 rounded-full`} />
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <footer className="mt-24 text-center text-blue-300 font-bold">
        <p>© 2026 A1 English Builder – Grade 5</p>
      </footer>
    </div>
  );
}
