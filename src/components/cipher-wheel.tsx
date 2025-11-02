"use client";

import { useState, useRef, useEffect, FC, PointerEvent } from 'react';
import { LaughingManLogo } from '@/components/icons/laughing-man-logo';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Unlock } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { encrypt } from '@/lib/cipher';

interface CipherWheelProps {
  onSuccess: () => void;
}

const SECRET_PHRASE = "I thought what I'd do was, I'd pretend I was one of those deaf-mutes";
const CORRECT_SHIFT = 7;
const ENCRYPTED_PHRASE = encrypt(SECRET_PHRASE, CORRECT_SHIFT);

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

const CipherWheel: FC<CipherWheelProps> = ({ onSuccess }) => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const wheelRef = useRef<SVGGElement>(null);
  const { toast } = useToast();

  const currentShift = Math.round(rotation / (360 / 26)) % 26;
  const displayShift = (currentShift + 26) % 26;

  const handlePointerDown = (e: PointerEvent<SVGGElement>) => {
    if (status === 'success') return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: PointerEvent<SVGGElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<SVGGElement>) => {
    if (!isDragging || !wheelRef.current) return;

    const svg = wheelRef.current.ownerSVGElement;
    if (!svg) return;
    
    const rect = svg.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
    setRotation(angle);
  };

  const handleSubmit = () => {
    if (status === 'success') return;

    const solvedShift = (26 - displayShift) % 26;

    if (solvedShift === CORRECT_SHIFT) {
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
        description: "Incorrect shift. Please try again.",
      });
      setTimeout(() => setStatus('idle'), 600);
    }
  };

  const renderCharacters = (chars: string[], radius: number, isInner = false) => {
    return chars.map((char, i) => {
      const angle = (i / chars.length) * 360 - 90;
      return (
        <text
          key={`char-${i}`}
          x={radius}
          y="0"
          transform={`rotate(${angle})`}
          textAnchor="middle"
          dominantBaseline="central"
          className={cn(
            "text-xs font-code fill-current",
            isInner ? "text-primary" : "text-muted-foreground"
          )}
        >
          {char}
        </text>
      );
    });
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className={cn(
        "w-full max-w-lg text-center transition-all duration-500 shadow-2xl animate-fade-in",
        status === 'error' && 'animate-shake'
      )}>
        <CardHeader>
           <CardTitle className="text-3xl font-headline">Authentication Required</CardTitle>
           <CardDescription>Rotate the inner wheel to find the correct shift.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative flex justify-center items-center select-none">
            <svg viewBox="0 0 300 300" className="w-full max-w-[300px] h-auto">
              {/* Outer Static Wheel */}
              <g transform="translate(150, 150)">
                  <circle r="145" stroke="hsl(var(--border))" strokeWidth="1" fill="hsl(var(--background))" />
                  <g>{renderCharacters(ALPHABET, 135)}</g>
              </g>

              {/* Inner Draggable Wheel */}
              <g
                ref={wheelRef}
                transform={`translate(150, 150) rotate(${rotation})`}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerMove={handlePointerMove}
                className={cn(status !== 'success' && 'cursor-grab', isDragging && 'cursor-grabbing')}
              >
                <circle r="120" stroke="hsl(var(--border))" strokeWidth="1" fill="hsl(var(--card))" />
                <g>{renderCharacters(ALPHABET, 110, true)}</g>
                 {/* Center Logo */}
                 <g transform={`rotate(${-rotation})`}>
                    <LaughingManLogo className={cn(
                      "h-32 w-32 transition-all text-primary",
                      status === 'success' && 'animate-logo-pulse text-accent'
                    )} x="-64" y="-55" />
                 </g>
              </g>
            </svg>
          </div>
          <div className="rounded-md border bg-muted p-4 font-code text-sm text-muted-foreground break-words">
            <p>{ENCRYPTED_PHRASE}</p>
          </div>
          <Button onClick={handleSubmit} className="w-full" disabled={status === 'success'}>
            {status === 'success' ? <Unlock /> : <Lock />}
            {status === 'success' ? 'UNLOCKED' : 'DECRYPT'}
          </Button>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground mx-auto">Current Shift: +{displayShift}</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CipherWheel;
