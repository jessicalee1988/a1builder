/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Breadcrumb } from './components/common/Breadcrumb';
import Home from './pages/Home';
import VocabularyList from './pages/Vocabulary/VocabularyList';
import VocabularyQuiz from './pages/Vocabulary/VocabularyQuiz';
import PronunciationTheory from './pages/Pronunciation/PronunciationTheory';
import PronunciationQuiz from './pages/Pronunciation/PronunciationQuiz';
import LanguageFocusTheory from './pages/LanguageFocus/LanguageFocusTheory';
import LanguageFocusQuiz from './pages/LanguageFocus/LanguageFocusQuiz';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
        <Navbar />
        <Breadcrumb />
        <main className="pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/vocabulary" element={<VocabularyList />} />
            <Route path="/vocabulary/quiz" element={<VocabularyQuiz />} />
            
            <Route path="/pronunciation" element={<PronunciationTheory />} />
            <Route path="/pronunciation/quiz" element={<PronunciationQuiz />} />
            
            <Route path="/grammar" element={<LanguageFocusTheory />} />
            <Route path="/grammar/quiz" element={<LanguageFocusQuiz />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}


