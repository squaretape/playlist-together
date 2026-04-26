# Playlist Collab Hub

A proof-of-concept React website for collaborative playlist building across platforms.

## Features

- Dynamic vibe themes: road trip, late night, study, dinner party, morning
- Add songs manually by title, artist, and link
- Mock metadata preview from pasted links
- Discover tab with genre-based song suggestions
- Group queue with visual and text-only views
- Drag-and-drop song reordering
- Up/down reorder buttons
- Remove songs from the queue
- Voting mode and anonymous add mode
- Playlist naming
- Playlist history with favorite/delete/open actions
- Friends active popup
- 100+ mock songs for realistic testing

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Upload this folder to a GitHub repository.
2. Go to Vercel and click **Add New Project**.
3. Import the GitHub repository.
4. Vercel should auto-detect Vite.
5. Use:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Deploy.

## Notes

This is frontend-only. It does not use real Spotify, YouTube, Apple Music, or SoundCloud APIs yet. The metadata, playlists, friends, and history are mock data stored in React state.
