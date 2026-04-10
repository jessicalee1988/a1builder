import React, { useState } from 'react';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';
import { cn } from '@/src/lib/utils';

interface MultipleChoiceQuizProps {
  question: {
    question: string;
    questionVi?: string;
    options: string[];
    answer: string;
  };
  onAnswer: (isCorrect: boolean) => void;
}

export const MultipleChoiceQuiz = ({ question, onAnswer }: MultipleChoiceQuizProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    onAnswer(option === question.answer);
  };

  return (
    <Card className="p-8">
      <div className="mb-8">
        <h3 className="text-2xl font-black text-slate-800 mb-2">{question.question}</h3>
        {question.questionVi && (
          <p className="text-slate-500 font-medium italic">{question.questionVi}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, index) => {
          const isCorrect = option === question.answer;
          const isSelected = selected === option;
          
          let buttonClass = "justify-start text-left h-auto py-4 px-6 text-lg border-2";
          let variant: any = "outline";

          if (selected) {
            if (isCorrect) {
              variant = "primary";
              buttonClass += " bg-deep-blue border-blue-800 text-white";
            } else if (isSelected) {
              variant = "primary";
              buttonClass += " bg-rose-500 border-rose-600 text-white";
            } else {
              buttonClass += " opacity-50";
            }
          }

          return (
            <Button
              key={index}
              variant={variant}
              onClick={() => handleSelect(option)}
              className={buttonClass}
              disabled={!!selected}
            >
              <span className="w-8 h-8 rounded-full bg-blue-100 text-deep-blue flex items-center justify-center mr-4 font-black shrink-0">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </Button>
          );
        })}
      </div>
    </Card>
  );
};
