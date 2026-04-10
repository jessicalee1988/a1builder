import React, { useState, useEffect } from 'react';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';
import { motion, AnimatePresence } from 'motion/react';

interface UnscrambleQuizProps {
  question: {
    word: string;
    meaning: string;
  };
  onAnswer: (isCorrect: boolean) => void;
}

export const UnscrambleQuiz = ({ question, onAnswer }: UnscrambleQuizProps) => {
  const [scrambled, setScrambled] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const letters = question.word.toUpperCase().split('');
    // Shuffle letters
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    setScrambled(letters);
    setCurrentGuess([]);
    setSubmitted(false);
  }, [question]);

  const addLetter = (letter: string, index: number) => {
    if (submitted) return;
    setCurrentGuess(prev => [...prev, letter.toUpperCase()]);
    setScrambled(prev => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
  };

  const removeLetter = (letter: string, index: number) => {
    if (submitted) return;
    setCurrentGuess(prev => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
    setScrambled(prev => [...prev, letter.toUpperCase()]);
  };

  const checkAnswer = () => {
    if (submitted || currentGuess.length !== question.word.length) return;
    setSubmitted(true);
    onAnswer(currentGuess.join('').toLowerCase() === question.word.toLowerCase());
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (submitted) return;

      const key = e.key.toUpperCase();
      
      // Handle backspace
      if (e.key === 'Backspace' && currentGuess.length > 0) {
        const lastIndex = currentGuess.length - 1;
        const lastLetter = currentGuess[lastIndex];
        removeLetter(lastLetter, lastIndex);
        return;
      }

      // Handle enter
      if (e.key === 'Enter' && currentGuess.length === question.word.length) {
        checkAnswer();
        return;
      }

      // Handle letters
      if (/^[A-Z]$/.test(key) || key === '-' || key === ' ') {
        const index = scrambled.findIndex(l => l.toUpperCase() === key);
        if (index !== -1) {
          addLetter(scrambled[index], index);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scrambled, currentGuess, submitted, question.word]);

  return (
    <Card className="p-8 text-center">
      <p className="text-blue-300 font-black uppercase tracking-widest text-sm mb-4">Sắp xếp các chữ cái</p>
      <p className="text-2xl font-black text-slate-700 mb-8">{question.meaning}</p>

      <div className="flex flex-wrap justify-center gap-3 mb-12 min-h-[4rem] p-4 bg-blue-50 rounded-2xl border-2 border-dashed border-blue-100">
        <AnimatePresence>
          {currentGuess.map((letter, i) => (
            <motion.button
              key={`guess-${i}-${letter}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => removeLetter(letter, i)}
              disabled={submitted}
              className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center font-black text-deep-blue text-xl border-2 border-blue-200"
            >
              {letter}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {scrambled.map((letter, i) => (
          <Button
            key={`scrambled-${i}-${letter}`}
            variant="secondary"
            onClick={() => addLetter(letter, i)}
            disabled={submitted}
            className="w-12 h-12 p-0 rounded-xl font-black text-xl"
          >
            {letter}
          </Button>
        ))}
      </div>

      <div className="flex gap-4 justify-center">
        <Button
          variant="outline"
          onClick={() => {
            setScrambled(question.word.toUpperCase().split('').sort(() => Math.random() - 0.5));
            setCurrentGuess([]);
          }}
          disabled={submitted}
        >
          Xóa hết
        </Button>
        <Button
          onClick={checkAnswer}
          disabled={submitted || currentGuess.length !== question.word.length}
          className="px-12"
        >
          Kiểm tra
        </Button>
      </div>
    </Card>
  );
};
