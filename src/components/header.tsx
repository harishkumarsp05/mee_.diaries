import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/user-nav';
import { CalendarNav } from '@/components/calendar-nav';
import { mockDiary } from '@/lib/mock-data';

export function Header() {
  // Assuming user A is the current user for the nav
  const currentUser = mockDiary.users[0];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="text-foreground" />
          </a>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <CalendarNav entries={mockDiary.entries} />
          <Button variant="outline">Export Scrapbook</Button>
          <UserNav user={currentUser} />
        </div>
      </div>
    </header>
  );
}
