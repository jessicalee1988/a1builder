import { Volume2 } from 'lucide-react';
import { Card } from '@/src/components/common/Card';
import { Button } from '@/src/components/common/Button';

interface WordCardProps {
  word: string;
  ipa: string;
  meaning_vi: string;
  audioText: string;
  topic: string;
}

export const WordCard = ({ word, ipa, meaning_vi, audioText, topic }: WordCardProps) => {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(audioText);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Card className="flex flex-col gap-4 p-6 border-l-8 border-l-deep-blue">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs font-black text-deep-blue bg-blue-50 px-2 py-1 rounded-md uppercase tracking-wider">
            {topic}
          </span>
          <h3 className="text-2xl font-black text-slate-800 mt-2">{word}</h3>
          <p className="text-blue-400 font-mono text-sm">{ipa}</p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={speak}
          className="w-10 h-10 p-0 rounded-full bg-blue-50 hover:bg-blue-100 text-deep-blue"
        >
          <Volume2 size={20} />
        </Button>
      </div>
      
      <div className="pt-2 border-t border-blue-50">
        <p className="text-lg font-black text-slate-700">{meaning_vi}</p>
      </div>
    </Card>
  );
};
