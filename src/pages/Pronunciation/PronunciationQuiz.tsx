import { useMemo, useState } from 'react';
import pronunciationData from '@/src/data/pronunciation.json';
import { QuizContainer } from '@/src/components/quiz/QuizContainer';
import { MultipleChoiceQuiz } from '@/src/components/quiz/MultipleChoiceQuiz';
import { useProgress } from '@/src/hooks/useProgress';
import { Button } from '@/src/components/common/Button';

type Category = 'all' | 's_es' | 'ed' | 'word_stress';

export default function PronunciationQuiz() {
  const { saveScore } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 's_es', name: 'Đuôi -s/-es' },
    { id: 'ed', name: 'Đuôi -ed' },
    { id: 'word_stress', name: 'Trọng âm' },
  ];

  const quizQuestions = useMemo(() => {
    let filtered = [...pronunciationData.quizzes];
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(q => q.category === selectedCategory);
    }
    return filtered.sort(() => 0.5 - Math.random());
  }, [selectedCategory]);

  const renderQuestion = (question: any, onAnswer: (isCorrect: boolean) => void) => {
    return <MultipleChoiceQuiz question={question} onAnswer={onAnswer} />;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-black text-deep-blue mb-6">Luyện tập phát âm</h1>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as Category)}
              variant={selectedCategory === cat.id ? 'primary' : 'secondary'}
              className="px-6 py-2 rounded-full text-sm font-black"
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      <QuizContainer
        key={selectedCategory}
        title={`Luyện tập: ${categories.find(c => c.id === selectedCategory)?.name}`}
        questions={quizQuestions}
        onFinish={(score) => saveScore('pronunciation', score)}
        renderQuestion={renderQuestion}
      />
    </div>
  );
}
