import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RotateCcw, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { Button } from '@/src/components/common/Button';
import { Card } from '@/src/components/common/Card';
import { useSound } from '@/src/hooks/useSound';
import { cn } from '@/src/lib/utils';

interface QuizContainerProps {
  questions: any[];
  onFinish: (score: number) => void;
  renderQuestion: (question: any, onAnswer: (isCorrect: boolean) => void) => React.ReactNode;
  title: string;
}

export const QuizContainer: React.FC<QuizContainerProps> = ({ questions, onFinish, renderQuestion, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);
  const { playSound } = useSound();

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
      playSound('success');
    } else {
      playSound('error');
    }
    setLastAnswerCorrect(isCorrect);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
      onFinish(Math.round((score / questions.length) * 100));
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setScore(0);
    setIsFinished(false);
    setShowExplanation(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center py-12"
      >
        <div className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-yellow-200">
          <Trophy size={64} className="text-white" />
        </div>
        <h2 className="text-4xl font-black text-slate-800 mb-2">Hoàn thành!</h2>
        <p className="text-xl text-blue-400 font-bold mb-8">Bạn đã làm rất tốt!</p>
        
        <div className="bg-white rounded-3xl p-8 max-w-sm mx-auto shadow-xl mb-8 border-2 border-blue-50">
          <div className="text-6xl font-black text-deep-blue mb-2">{percentage}%</div>
          <p className="text-blue-300 font-black uppercase tracking-widest text-sm">Điểm số của bạn</p>
          <div className="mt-6 flex justify-center gap-4 text-sm font-black">
            <div className="text-deep-blue">
              <span className="block text-2xl">{score}</span>
              Đúng
            </div>
            <div className="text-rose-500">
              <span className="block text-2xl">{questions.length - score}</span>
              Sai
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button onClick={restart} variant="secondary" className="gap-2">
            <RotateCcw size={20} />
            Làm lại
          </Button>
          <Button onClick={() => window.history.back()} variant="primary">
            Quay lại
          </Button>
        </div>
      </motion.div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800">{title}</h2>
          <p className="text-blue-300 font-black">Câu hỏi {currentIndex + 1} / {questions.length}</p>
        </div>
        <div className="w-16 h-16 rounded-full border-4 border-blue-100 flex items-center justify-center font-black text-deep-blue">
          {Math.round(((currentIndex) / questions.length) * 100)}%
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
        >
          {renderQuestion(currentQuestion, handleAnswer)}
        </motion.div>
      </AnimatePresence>

      {showExplanation && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mt-8"
        >
          <Card className={cn(
            "border-2",
            lastAnswerCorrect ? "border-blue-200 bg-soft-blue" : "border-rose-200 bg-rose-50"
          )}>
            <div className="flex items-start gap-4">
              {lastAnswerCorrect ? (
                <CheckCircle2 className="text-deep-blue shrink-0" size={24} />
              ) : (
                <XCircle className="text-rose-500 shrink-0" size={24} />
              )}
              <div>
                <h4 className={cn(
                  "font-black text-lg mb-1",
                  lastAnswerCorrect ? "text-deep-blue" : "text-rose-700"
                )}>
                  {lastAnswerCorrect ? "Chính xác!" : "Chưa đúng rồi!"}
                </h4>
                <p className="text-slate-700 font-bold mb-4">{currentQuestion.explanation}</p>
                <Button onClick={nextQuestion} variant="primary" className="gap-2">
                  {currentIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                  <ArrowRight size={20} />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};
