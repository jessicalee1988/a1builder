import { useState, useMemo } from 'react';
import { Search, Filter, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import vocabularyData from '@/src/data/vocabulary_A1_200_words.json';
import { WordCard } from '@/src/components/vocabulary/WordCard';
import { Button } from '@/src/components/common/Button';
import { VocabularyWord } from '@/src/types';

export default function VocabularyList() {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');

  const words = vocabularyData as VocabularyWord[];

  const topics = useMemo(() => {
    const t = new Set(words.map(w => w.topic));
    return ['All', ...Array.from(t)];
  }, [words]);

  const filteredWords = useMemo(() => {
    return words.filter(w => {
      const matchesSearch = w.word.toLowerCase().includes(search.toLowerCase()) || 
                           w.meaning_vi.toLowerCase().includes(search.toLowerCase());
      const matchesTopic = selectedTopic === 'All' || w.topic === selectedTopic;
      return matchesSearch && matchesTopic;
    });
  }, [search, selectedTopic, words]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-deep-blue mb-2">Từ vựng</h1>
          <p className="text-blue-400 font-bold">Khám phá và học các từ mới thú vị!</p>
        </div>
        <Link to="/vocabulary/quiz">
          <Button variant="yellow" size="lg" className="gap-2">
            <Gamepad2 size={24} />
            Luyện tập ngay
          </Button>
        </Link>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm từ vựng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-2 border-blue-50 focus:border-deep-blue focus:outline-none shadow-sm transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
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

      {filteredWords.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWords.map(word => (
            <WordCard key={word.id} {...word} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-blue-100">
          <p className="text-xl font-bold text-blue-300">Không tìm thấy từ nào phù hợp :(</p>
        </div>
      )}
    </div>
  );
}
