const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory message store (replace with DB in production)
const messages = [];

app.get('/health', (req, res) => res.json({ ok: true }));

// Return last 50 messages
app.get('/messages', (req, res) => {
  res.json(messages.slice(-50));
});

// Simple login endpoint (no auth, just returns user object)
app.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'username required' });
  const user = { id: username, username };
  res.json(user);
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', socket => {
  console.log('socket connected', socket.id);

  socket.on('login', (user) => {
    socket.user = user;
    console.log('user logged in', user);
  });

  socket.on('join', (room) => {
    socket.join(room);
    console.log(`${socket.id} joined ${room}`);
  });

  // Received message from client
  socket.on('send_message', (msg) => {
    const message = {
      id: Date.now().toString(),
      from: socket.user ? socket.user.username : 'anonymous',
      text: msg.text,
      room: msg.room || 'global',
      ts: new Date().toISOString()
    };
    messages.push(message);
    // broadcast to room
    io.to(message.room).emit('message', message);
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
