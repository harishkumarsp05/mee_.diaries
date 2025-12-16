import type { DailyEntry, User } from '@/lib/types';
import { Entry } from './entry';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format, isToday } from 'date-fns';
import { cn } from '@/lib/utils';

interface UserViewProps {
  user: User;
  entries: DailyEntry[];
  theme: 'cloud' | 'bloom';
}

export function UserView({ user, entries, theme }: UserViewProps) {
  const todayEntry = entries.find(e => isToday(new Date(e.date.replace(/-/g, '/'))));
  const pastEntries = entries.filter(e => !isToday(new Date(e.date.replace(/-/g, '/'))));

  const todayDateStr = format(new Date(), 'yyyy-MM-dd');
  const todayData: DailyEntry = todayEntry || { date: todayDateStr };

  return (
    <div className={cn('flex flex-col h-full p-4 md:p-8 bg-background', theme === 'cloud' ? 'theme-cloud' : 'theme-bloom')}>
      <h2 className="text-2xl font-bold mb-4 text-foreground/80">
        {user.name}'s Universe
      </h2>
      
      <div className="mb-8">
        <Entry day={todayData} user={user} theme={theme} />
      </div>

      <h3 className="text-xl font-semibold mb-4 text-muted-foreground">History</h3>
      
      <ScrollArea className="flex-1">
        <div className="space-y-6 pr-4">
          {pastEntries.map(day => (
            <Entry key={`${day.date}-${user.id}`} day={day} user={user} theme={theme} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
