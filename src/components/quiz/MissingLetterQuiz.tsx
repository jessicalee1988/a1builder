import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';

interface MissingLetterQuizProps {
  question: {
    displayMask: string;
    answer: string;
    hint: string;
    topic: string;
  };
  onAnswer: (isCorrect: boolean) => void;
}

export const MissingLetterQuiz = ({ question, onAnswer }: MissingLetterQuizProps) => {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // The version of the word with missing letters
  const displayWord = question.displayMask;
  
  // Extract the missing letters in order to compare with user input
  const correctAnswer = useMemo(() => {
    const word = question.answer.toLowerCase();
    const mask = question.displayMask.toLowerCase();
    let missing = '';
    for (let i = 0; i < mask.length; i++) {
      if (mask[i] === '_') {
        missing += word[i];
      }
    }
    return missing;
  }, [question]);

  useEffect(() => {
    setInput('');
    setSubmitted(false);
  }, [question]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || !input) return;
    
    setSubmitted(true);
    onAnswer(input.toLowerCase() === correctAnswer.toLowerCase());
  };

  const missingCount = (displayWord.match(/_/g) || []).length;

  return (
    <Card className="p-8 text-center">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-black text-deep-blue bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">
          {question.topic}
        </span>
        <p className="text-blue-300 font-black uppercase tracking-widest text-xs">Điền chữ cái còn thiếu</p>
      </div>
      
      <h3 className="text-5xl font-black text-deep-blue mb-4 tracking-[0.2em] ml-[0.2em]">
        {displayWord.toUpperCase()}
      </h3>
      <p className="text-xl font-black text-slate-700 mb-8">({question.hint})</p>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6">
        <input
          type="text"
          maxLength={missingCount}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={submitted}
          placeholder={`${missingCount} chữ cái`}
          className="w-48 h-20 text-4xl text-center font-black border-4 border-blue-100 rounded-2xl focus:border-deep-blue focus:outline-none uppercase placeholder:text-blue-100 placeholder:text-xl"
          autoFocus
        />
        <Button
          type="submit"
          disabled={submitted || !input}
          size="lg"
          className="w-full sm:w-auto"
        >
          Kiểm tra
        </Button>
      </form>
    </Card>
  );
};
