import React, { useState, useEffect } from 'react';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';
import { Volume2 } from 'lucide-react';

interface ListeningQuizProps {
  question: {
    audioText: string;
    question: string;
    options: string[];
    answer: string;
    topic: string;
  };
  onAnswer: (isCorrect: boolean) => void;
}

export const ListeningQuiz = ({ question, onAnswer }: ListeningQuizProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const playAudio = () => {
    const utterance = new SpeechSynthesisUtterance(question.audioText);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    playAudio();
    setSelected(null);
    setSubmitted(false);
  }, [question]);

  const handleSubmit = (option: string) => {
    if (submitted) return;
    setSelected(option);
    setSubmitted(true);
    onAnswer(option === question.answer);
  };

  return (
    <Card className="p-8 text-center">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-black text-deep-blue bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">
          {question.topic}
        </span>
        <p className="text-blue-300 font-black uppercase tracking-widest text-xs">Nghe và chọn từ đúng</p>
      </div>

      <div className="mb-8">
        <Button
          variant="secondary"
          size="lg"
          onClick={playAudio}
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-lg hover:scale-105 transition-transform bg-blue-50 hover:bg-blue-100"
        >
          <Volume2 size={40} className="text-deep-blue" />
        </Button>
        <p className="mt-4 text-blue-400 font-black">Nhấn để nghe lại</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleSubmit(option)}
            disabled={submitted}
            className={`
              p-4 rounded-2xl font-black text-xl transition-all border-2
              ${submitted && option === question.answer 
                ? 'bg-soft-blue border-deep-blue text-deep-blue' 
                : submitted && option === selected && option !== question.answer
                ? 'bg-rose-50 border-rose-500 text-rose-700'
                : 'bg-white border-blue-50 text-slate-700 hover:border-deep-blue hover:bg-blue-50'
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </Card>
  );
};
