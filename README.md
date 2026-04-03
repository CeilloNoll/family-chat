# IM Starter (Node.js + Vue + IM SDK wrapper)

This repository contains a small messaging app skeleton with:

- `server/` — Node.js + Express + socket.io server
- `client/` — Vue 3 + Vite frontend
- `client/src/sdk/im-sdk.js` — a small IM SDK wrapper that uses socket.io-client (so you can later swap in a real IM SDK)

Quick start (from PowerShell):

1. Start server:

```powershell
cd c:\projects\im\server; npm install; npm start
```

2. Start client (in a separate terminal):

```powershell
cd c:\projects\im\client; npm install; npm run dev
```

Server runs on http://localhost:3000 and the client Vite dev server runs on http://localhost:5173 by default.

Notes:
- This is a minimal, educational skeleton. The server stores messages in memory — use a database for production.
- `client/src/sdk/im-sdk.js` exposes a tiny API (init, login, joinRoom, sendMessage, onMessage, getHistory) that mimics an IM SDK surface.

Next steps you might want:
- Add persistent storage (Redis/Postgres)
- Add auth (JWT or OAuth)
- Replace the SDK wrapper with a commercial IM SDK by mapping its methods to the wrapper

