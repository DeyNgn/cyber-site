"use client";

import { useState } from 'react';
import CipherChallenge from '@/components/cipher-challenge';
import HomePage from '@/components/home-page';

export default function Page() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleSuccess = () => {
    setIsFadingOut(true);
    // Timeout should match animation duration in tailwind.config.ts
    setTimeout(() => {
      setIsUnlocked(true);
    }, 500); 
  };

  if (isUnlocked) {
    return <HomePage />;
  }

  return (
    <main className={isFadingOut ? 'animate-fade-out' : 'animate-fade-in'}>
      <CipherChallenge onSuccess={handleSuccess} />
    </main>
  );
}
