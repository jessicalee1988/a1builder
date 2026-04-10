import { useState, useCallback } from 'react';

export function useSound() {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('english_builder_muted');
    return saved === 'true';
  });

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newState = !prev;
      localStorage.setItem('english_builder_muted', String(newState));
      return newState;
    });
  }, []);

  const playSound = useCallback((type: 'success' | 'error' | 'click') => {
    if (isMuted) return;

    const sounds = {
      success: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
      error: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3',
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'
    };

    const audio = new Audio(sounds[type]);
    audio.play().catch(() => {}); // Ignore autoplay errors
  }, [isMuted]);

  return { isMuted, toggleMute, playSound };
}
