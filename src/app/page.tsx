'use client';
import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { UserView } from '@/components/user-view';
import { FriendshipBridge } from '@/components/friendship-bridge';
import { AuthView } from '@/components/auth-view';
import { mockDiary } from '@/lib/mock-data';
import { isToday } from 'date-fns';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [diary] = useState(mockDiary);
  const [bothEntriesToday, setBothEntriesToday] = useState(false);

  useEffect(() => {
    const today = diary.entries.find(e => isToday(new Date(e.date.replace(/-/g, '/'))));
    const bothWritten = !!(today?.userA_entry && today?.userB_entry);
    setBothEntriesToday(bothWritten);
  }, [diary.entries]);

  // This is a workaround for the two-theme setup to avoid hydration errors.
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])


  if (!isClient) {
    return null; // Render nothing on the server to avoid hydration mismatch
  }

  if (!isAuthenticated) {
    return <AuthView onAuthSuccess={() => setIsAuthenticated(true)} />;
  }

  const [userA, userB] = diary.users;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] h-[calc(100vh-4rem)]">
        <UserView user={userA} entries={diary.entries} theme="cloud" />
        <FriendshipBridge bothEntriesToday={bothEntriesToday} />
        <UserView user={userB} entries={diary.entries} theme="bloom" />
      </main>
    </div>
  );
}
