'use client';

import { useRouter } from 'next/navigation';
import CipherWheel from '@/components/cipher-wheel';

export default function Page() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/home');
  };

  return (
    <main className="min-h-screen bg-background">
      <CipherWheel onSuccess={handleSuccess} />
    </main>
  );
}
