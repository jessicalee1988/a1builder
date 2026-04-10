import { useState, useEffect } from 'react';

export function useProgress() {
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('english_builder_scores');
    return saved ? JSON.parse(saved) : {};
  });

  const saveScore = (moduleId: string, score: number) => {
    const newScores = { ...scores, [moduleId]: Math.max(scores[moduleId] || 0, score) };
    setScores(newScores);
    localStorage.setItem('english_builder_scores', JSON.stringify(newScores));
  };

  return { scores, saveScore };
}
