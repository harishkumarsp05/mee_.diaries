'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import type { DailyEntry } from '@/lib/types';

export function CalendarNav({ entries }: { entries: DailyEntry[] }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);

  const entryDates = entries.map(entry => new Date(entry.date.replace(/-/g, '/')));

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    // In a real app, you would scroll to the entry for this date.
    if (selectedDate) {
      console.log('Navigating to', format(selectedDate, 'yyyy-MM-dd'));
      setOpen(false);
    }
  };

  const modifiers = {
    written: entryDates,
  };

  const modifiersStyles = {
    written: {
      color: 'hsl(var(--primary-foreground))',
      backgroundColor: 'hsl(var(--primary))',
    },
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <CalendarIcon className="mr-2 h-4 w-4" />
          <span>Calendar</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Navigate to a date</DialogTitle>
          <DialogDescription>
            Select a day to view its entry. Highlighted days have at least one entry.
          </DialogDescription>
        </DialogHeader>
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          initialFocus
          modifiers={modifiers}
          modifiersStyles={modifiersStyles}
          className="rounded-md border"
        />
      </DialogContent>
    </Dialog>
  );
}
