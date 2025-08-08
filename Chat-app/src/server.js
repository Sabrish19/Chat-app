//server.jsx
import http from 'http';
import { Server } from 'socket.io';
import express from 'express';
import cors from 'cors';

const app = express();

// ✅ Correct usage of cors middleware
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// ✅ Socket event handler
io.on('connection', (socket) => {
  console.log("✅ New Client Connected");

  socket.on('chat message', (msg) => {
    console.log("📨 Received:", msg);
    // Broadcast the message to all connected clients
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log("❌ Client Disconnected");
  });
});

// ✅ Start the server
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Socket.IO Server running at http://localhost:${PORT}`);
});