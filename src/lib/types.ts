export type User = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Entry = {
  text: string;
  userId: string;
  writtenAt: Date;
};

export type DailyEntry = {
  date: string; // YYYY-MM-DD
  userA_entry?: Entry;
  userB_entry?: Entry;
};

export type Diary = {
  id: string;
  users: [User, User];
  entries: DailyEntry[];
};
