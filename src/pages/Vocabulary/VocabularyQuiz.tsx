import { useState, useMemo } from 'react';
import vocabularyData from '@/src/data/vocabulary_A1_200_words.json';
import missingLetterData from '@/src/data/vocab_missing_letter.json';
import unscrambleData from '@/src/data/vocab_unscramble_word.json';
import listeningData from '@/src/data/vocab_listening.json';
import { QuizContainer } from '@/src/components/quiz/QuizContainer';
import { MissingLetterQuiz } from '@/src/components/quiz/MissingLetterQuiz';
import { UnscrambleQuiz } from '@/src/components/quiz/UnscrambleQuiz';
import { ListeningQuiz } from '@/src/components/quiz/ListeningQuiz';
import { useProgress } from '@/src/hooks/useProgress';
import { VocabularyWord } from '@/src/types';

export default function VocabularyQuiz() {
  const { saveScore } = useProgress();
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [quizKey, setQuizKey] = useState(0); // Used to reset the quiz when topic changes

  const words = vocabularyData as VocabularyWord[];

  const topics = useMemo(() => {
    const t = new Set([
      ...words.map(w => w.topic), 
      ...missingLetterData.map(q => q.topic),
      ...unscrambleData.map(q => q.topic),
      ...listeningData.map(q => q.topic)
    ]);
    return ['All', ...Array.from(t)];
  }, [words]);

  // Pick 20 random questions based on selected topic
  const quizQuestions = useMemo(() => {
    // Filter Missing Letter questions
    const filteredMissing = missingLetterData.filter(q => selectedTopic === 'All' || q.topic === selectedTopic);
    const shuffledMissing = [...filteredMissing].sort(() => 0.5 - Math.random());
    const selectedMissing = shuffledMissing.slice(0, 7).map(q => ({
      ...q,
      displayMask: q.question,
      type: 'missing',
      explanation: `Từ này là "${q.answer}" có nghĩa là "${q.hint}".`
    }));

    // Filter Unscramble questions
    const filteredUnscramble = unscrambleData.filter(q => selectedTopic === 'All' || q.topic === selectedTopic);
    const shuffledUnscramble = [...filteredUnscramble].sort(() => 0.5 - Math.random());
    const selectedUnscramble = shuffledUnscramble.slice(0, 7).map(q => ({
      ...q,
      word: q.answer,
      meaning: q.hint,
      type: 'unscramble',
      explanation: `Từ này là "${q.answer}" có nghĩa là "${q.hint}".`
    }));

    // Filter Listening questions
    const filteredListening = listeningData.filter(q => selectedTopic === 'All' || q.topic === selectedTopic);
    const shuffledListening = [...filteredListening].sort(() => 0.5 - Math.random());
    const selectedListening = shuffledListening.slice(0, 6).map(q => ({
      ...q,
      type: 'listening',
      explanation: q.explanation
    }));

    // Combine and shuffle the 20 questions (or fewer if not enough data)
    return [...selectedMissing, ...selectedUnscramble, ...selectedListening].sort(() => 0.5 - Math.random());
  }, [words, selectedTopic, quizKey]);

  const renderQuestion = (question: any, onAnswer: (isCorrect: boolean) => void) => {
    if (question.type === 'missing') {
      return <MissingLetterQuiz question={question} onAnswer={onAnswer} />;
    }
    if (question.type === 'listening') {
      return <ListeningQuiz question={question} onAnswer={onAnswer} />;
    }
    return <UnscrambleQuiz question={question} onAnswer={onAnswer} />;
  };

  const handleRestart = () => {
    setQuizKey(prev => prev + 1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-deep-blue mb-4 text-center">Luyện tập từ vựng</h1>
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar justify-center">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => {
                setSelectedTopic(topic);
                handleRestart();
              }}
              className={`px-6 py-2 rounded-xl font-black whitespace-nowrap transition-all ${
                selectedTopic === topic 
                ? 'bg-deep-blue text-white shadow-lg shadow-blue-200' 
                : 'bg-white text-blue-600 hover:bg-blue-50 border-2 border-blue-50'
              }`}
            >
              {topic === 'All' ? 'Tất cả' : topic}
            </button>
          ))}
        </div>
      </div>

      {quizQuestions.length > 0 ? (
        <QuizContainer
          key={`${selectedTopic}-${quizKey}`}
          title={`Chủ đề: ${selectedTopic === 'All' ? 'Tất cả' : selectedTopic}`}
          questions={quizQuestions}
          onFinish={(score) => saveScore('vocabulary', score)}
          renderQuestion={renderQuestion}
        />
      ) : (
        <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-blue-100">
          <p className="text-xl font-black text-blue-300">Không có đủ câu hỏi cho chủ đề này :(</p>
        </div>
      )}
    </div>
  );
}
