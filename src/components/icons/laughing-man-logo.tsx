import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';
import { useId } from 'react';

export function LaughingManLogo({ className, ...props }: SVGProps<SVGSVGElement> & { className?: string }) {
  const uniqueId = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      width="200"
      height="200"
      className={cn("fill-current", className)}
      {...props}
      aria-labelledby="laughingManTitle"
    >
      <title id="laughingManTitle">The Laughing Man Logo</title>
      <defs>
        <path
          id={uniqueId}
          d="M 20,100 A 80,80 0 1 1 180,100 A 80,80 0 1 1 20,100"
          fill="none"
        />
      </defs>

      <g className="font-code uppercase" style={{ fontSize: '10.5px' }}>
        <text>
          <textPath href={`#${uniqueId}`} startOffset="50%" textAnchor="middle">
            I thought what I'd do was, I'd pretend I was one of those deaf-mutes
          </textPath>
        </text>
      </g>
      
      <g transform="translate(100, 100)">
        {/* Face */}
        <circle cx="0" cy="15" r="45" fill="hsl(var(--background))" />
        <path d="M -30,-15 Q 0,-30 30,-15" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
        <path d="M -20,15 A 20 20 0 0 0 20 15" stroke="currentColor" fill="none" strokeWidth="3" />
        <circle cx="-15" cy="0" r="3" fill="currentColor" />
        <circle cx="15" cy="0" r="3" fill="currentColor" />

        {/* Cap */}
        <path d="M -35 -20 A 40 40 0 0 1 35 -20 L 0 -50 Z" className="fill-primary" />
        <circle cx="0" cy="-35" r="6" fill="hsl(var(--destructive))" />
      </g>
    </svg>
  );
}
