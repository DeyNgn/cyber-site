"use client";

import { useState } from 'react';
import CipherWheel from '@/components/cipher-wheel';
import HomePage from '@/components/home-page';

export default function Page() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleSuccess = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsUnlocked(true);
    }, 1000); // Increased timeout for a smoother fade
  };

  return (
    <main className={`min-h-screen bg-background transition-opacity duration-1000 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}>
      {isUnlocked ? <HomePage /> : <CipherWheel onSuccess={handleSuccess} />}
    </main>
  );
}
