"use client";

import { useState, FormEvent, FC } from 'react';
import { encrypt } from '@/lib/cipher';
import { LaughingManLogo } from '@/components/icons/laughing-man-logo';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, Unlock } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

interface CipherChallengeProps {
  onSuccess: () => void;
}

const SECRET_PHRASE = "I thought what I'd do was, I'd pretend I was one of those deaf-mutes";
const SHIFT = 7;
const ENCRYPTED_PHRASE = encrypt(SECRET_PHRASE, SHIFT);

const CipherChallenge: FC<CipherChallengeProps> = ({ onSuccess }) => {
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === 'success') return;

    if (inputValue.trim().toLowerCase() === SECRET_PHRASE.toLowerCase()) {
      setStatus('success');
      toast({
        title: "Access Granted",
        description: "Decrypting and loading system...",
        className: "bg-primary text-primary-foreground border-primary"
      });
      setTimeout(onSuccess, 2000);
    } else {
      setStatus('error');
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Incorrect decryption key. Please try again.",
      });
      setInputValue('');
      setTimeout(() => setStatus('idle'), 600);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className={cn(
        "w-full max-w-lg text-center transition-all duration-500 shadow-2xl",
        status === 'error' && 'animate-shake'
      )}>
        <CardHeader>
          <div className="mx-auto mb-6">
            <LaughingManLogo className={cn(
              "h-32 w-32 transition-all text-primary",
              status === 'success' && 'animate-logo-pulse text-accent'
            )}/>
          </div>
          <CardTitle className="text-3xl font-headline">Authentication Required</CardTitle>
          <CardDescription>Decrypt the following message to proceed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border bg-muted p-4 font-code text-sm text-muted-foreground break-words">
            <p>{ENCRYPTED_PHRASE}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="decryption-key"
              type="text"
              placeholder="Enter decrypted message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={status === 'success'}
              aria-label="Decryption input"
            />
            <Button type="submit" className="w-full" disabled={status === 'success'}>
              {status === 'success' ? <Unlock /> : <Lock />}
              {status === 'success' ? 'UNLOCKED' : 'DECRYPT'}
            </Button>
          </form>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground mx-auto">Caesar Cipher | Shift: +{SHIFT}</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CipherChallenge;
