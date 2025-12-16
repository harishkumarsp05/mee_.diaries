# **App Name**: mee_.diaries

## Core Features:

- Authentication & Access: Email/password authentication using Firebase Auth. One diary per user, shared by exactly two users. Diary owner invites one friend; once joined, the diary is locked permanently.
- Daily Diary Entries: Each user can write one short positive memory per day, keyed by date (YYYY-MM-DD). Entries auto-save while typing, past entries become read-only. Full emoji support.
- Dual-Pookie Universe UI: Split-screen layout representing two personal universes: Cloud Universe (User A) and Bloom Universe (User B). Each side shows today’s entry and a scrollable history. A central visual divider (“Friendship Bridge”) subtly reacts to entry completion.
- History & Navigation: Vertical scrolling to view past entries. Calendar modal for direct date navigation with indicators for who wrote on each day.
- Scrapbook Export: Export diary entries as a PDF scrapbook. Each date shows both users’ entries together in a calm, scrapbook-style layout. PDFs are stored securely for later download.
- Daily Reminder Notifications: Optional daily reminder notifications sent only if the user has not written that day. User-configurable reminder time with a gentle, non-pushy tone.
- Offline & App-Like Experience: Offline-first behavior with automatic sync when online. Installable as a Progressive Web App (PWA).

## Style Guidelines:

- Soft sky-inspired tones (lavender-blue, mint) for Cloud Universe (User A).
- Soft peach, lavender, and cream tones for Bloom Universe (User B).
- Minimal and soft color palette for the Center Divider.
- Handwritten or human-friendly serif font for diary text.
- Clean supporting font for UI labels.
- No icons where text labels suffice.
- Rounded, cloud-like note surfaces for Cloud Universe (User A).
- Rounded, petal-like note surfaces for Bloom Universe (User B).
- Subtle transitions only.
- Gentle feedback animations (no bouncing, no gamification).
- Subtle animation responding to diary completion on the Center Divider.