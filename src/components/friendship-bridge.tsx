'use client';
import { cn } from '@/lib/utils';

export function FriendshipBridge({ bothEntriesToday }: { bothEntriesToday: boolean }) {
  return (
    <div className="hidden md:flex flex-col items-center justify-center w-16 bg-muted/30">
        <div className={cn(
            "w-1 h-24 bg-primary/20 rounded-full relative transition-all duration-1000",
            bothEntriesToday && "bg-primary/80 shadow-lg shadow-primary/50"
        )}>
            <div className={cn(
                "absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary/30 transition-all duration-500",
                bothEntriesToday && "bg-primary animate-glow"
            )}></div>
            <div className={cn(
                "absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary/30 transition-all duration-500",
                bothEntriesToday && "bg-primary animate-glow"
            )}></div>
        </div>
    </div>
  );
}
