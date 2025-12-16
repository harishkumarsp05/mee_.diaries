'use client';

import { useState } from 'react';
import { format, isToday } from 'date-fns';
import { cn } from '@/lib/utils';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import type { DailyEntry, User } from '@/lib/types';

interface EntryProps {
  day: DailyEntry;
  user: User;
  theme: 'cloud' | 'bloom';
}

export function Entry({ day, user, theme }: EntryProps) {
  const entryData = theme === 'cloud' ? day.userA_entry : day.userB_entry;
  
  const [text, setText] = useState(entryData?.text || '');
  const date = new Date(day.date.replace(/-/g, '/'));
  const isEditable = isToday(date);

  const debouncedSave = useDebouncedCallback((value: string) => {
    // In a real app, this would save to Firestore
    console.log(`Saving entry for ${user.name} on ${day.date}:`, value);
  }, 1000);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isEditable) {
      setText(e.target.value);
      debouncedSave(e.target.value);
    }
  };

  const shapeClass = theme === 'cloud' ? 'shape-cloud' : 'shape-petal';
  const cardClasses = cn(
    'min-h-[200px] shadow-lg transition-all duration-300',
    shapeClass,
    isEditable ? 'border-2 border-primary/50' : 'border'
  );

  return (
    <Card className={cardClasses}>
      <CardHeader>
        <CardTitle className="text-sm font-normal text-muted-foreground">
          {format(date, 'MMMM d, yyyy')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isEditable ? (
          <Textarea
            value={text}
            onChange={handleTextChange}
            placeholder="What's a positive memory from today?"
            className="font-headline text-lg border-none focus-visible:ring-0 resize-none h-48 bg-transparent"
          />
        ) : (
          <p className="font-headline text-lg whitespace-pre-wrap p-3">
            {entryData?.text || <span className="text-muted-foreground italic">No entry for this day.</span>}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
