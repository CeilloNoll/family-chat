Server: Express + socket.io

Run:

```powershell
cd c:\projects\im\server; npm install; npm start
```

The server exposes:
- GET /health
- POST /login { username }
- GET /messages
- socket.io events: login, join, send_message, message
