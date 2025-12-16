import { PlaceHolderImages } from "./placeholder-images";
import type { Diary, User } from "./types";
import { subDays, format } from 'date-fns';

const userA: User = {
  id: 'user_a',
  name: 'Alex',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'user-avatar-cloud')?.imageUrl || '',
};

const userB: User = {
  id: 'user_b',
  name: 'Ben',
  avatarUrl: PlaceHolderImages.find(img => img.id === 'user-avatar-bloom')?.imageUrl || '',
};

export const mockDiary: Diary = {
  id: 'diary_1',
  users: [userA, userB],
  entries: [
    {
      date: format(new Date(), 'yyyy-MM-dd'),
      userA_entry: {
        text: 'Today was a good day. The sky was so clear and I felt a sense of peace just looking at the clouds.',
        userId: 'user_a',
        writtenAt: new Date(),
      },
      // User B hasn't written today yet
    },
    {
      date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
      userA_entry: {
        text: 'I tried a new coffee shop and it was amazing. The little things make a difference.',
        userId: 'user_a',
        writtenAt: subDays(new Date(), 1),
      },
      userB_entry: {
        text: 'My new plant finally bloomed! It has the prettiest pink petals. Made my whole morning.',
        userId: 'user_b',
        writtenAt: subDays(new Date(), 1),
      },
    },
    {
      date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
      userA_entry: {
        text: 'Finished a book I was reading. It felt so satisfying to reach the end.',
        userId: 'user_a',
        writtenAt: subDays(new Date(), 2),
      },
      userB_entry: {
        text: 'Had a long video call with an old friend. It was like no time had passed at all.',
        userId: 'user_b',
        writtenAt: subDays(new Date(), 2),
      },
    },
    {
        date: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
        userB_entry: {
          text: 'Found a beautiful seashell on the beach. Nature is the best artist.',
          userId: 'user_b',
          writtenAt: subDays(new Date(), 4),
        },
      },
  ],
};
