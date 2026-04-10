export interface VocabularyWord {
  id: string;
  word: string;
  ipa: string;
  meaning_vi: string;
  topic: string;
  audioText: string;
}

export interface TheoryItem {
  id: string;
  title: string;
  titleVi: string;
  content: string;
  contentVi: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  questionVi?: string;
  options: string[];
  answer: string;
  explanation: string;
  type?: string;
}

export interface ContentData {
  theory: TheoryItem[];
  quizzes: QuizQuestion[];
}
