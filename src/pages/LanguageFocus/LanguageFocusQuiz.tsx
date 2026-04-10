import { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import grammarData from '@/src/data/grammar.json';
import { QuizContainer } from '@/src/components/quiz/QuizContainer';
import { MultipleChoiceQuiz } from '@/src/components/quiz/MultipleChoiceQuiz';
import { useProgress } from '@/src/hooks/useProgress';

export default function LanguageFocusQuiz() {
  const { saveScore } = useProgress();
  const [filter, setFilter] = useState('tenses');

  const mainCategories = [
    { id: 'tenses', name: 'Các thì', subcats: ['present_simple', 'present_continuous', 'past_simple', 'future_simple'] },
    { id: 'sentence_structure', name: 'Cấu trúc câu', subcats: ['sentence_structure'] },
    { id: 'review', name: 'Tổng hợp', subcats: ['review'] }
  ];

  const quizQuestions = useMemo(() => {
    const selectedCat = mainCategories.find(c => c.id === filter);
    if (!selectedCat) return [];
    
    const filtered = grammarData.quizzes.filter(q => 
      selectedCat.subcats.includes(q.category)
    );
    return [...filtered].sort(() => 0.5 - Math.random());
  }, [filter]);

  const renderQuestion = (question: any, onAnswer: (isCorrect: boolean) => void) => {
    return <MultipleChoiceQuiz question={question} onAnswer={onAnswer} />;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col items-center mb-8">
        <div className="flex items-center gap-2 mb-4 text-blue-400 font-black uppercase tracking-widest text-xs">
          <Filter size={14} />
          Lọc theo chủ đề
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {mainCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2.5 rounded-xl font-black text-sm transition-all ${
                filter === cat.id 
                ? 'bg-deep-blue text-white shadow-md shadow-blue-100' 
                : 'bg-white text-blue-600 border border-blue-100 hover:bg-blue-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div key={filter}>
        <QuizContainer
          title="Luyện tập ngữ pháp"
          questions={quizQuestions}
          onFinish={(score) => saveScore('grammar', score)}
          renderQuestion={renderQuestion}
        />
      </div>
    </div>
  );
}
