const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const users = {}; // In-memory storage: { id: { name, email, socketId } }

app.use(express.static('public'));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.post('/register', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Nom et email requis' });
  }
  const id = uuidv4();
  users[id] = { name, email };
  res.json({ id });
});

io.on('connection', (socket) => {
  console.log('Utilisateur connecté:', socket.id);

  socket.on('join', (id) => {
    if (users[id]) {
      users[id].socketId = socket.id;
      socket.userId = id;
      console.log(`Utilisateur ${id} rejoint avec socket ${socket.id}`);
    }
  });

  socket.on('call-user', (data) => {
    const { targetId, offer } = data;
    const targetSocket = users[targetId]?.socketId;
    if (targetSocket) {
      io.to(targetSocket).emit('incoming-call', { from: socket.userId, offer });
    } else {
      socket.emit('call-error', 'Utilisateur non trouvé');
    }
  });

  socket.on('answer-call', (data) => {
    const { to, answer } = data;
    const targetSocket = users[to]?.socketId;
    if (targetSocket) {
      io.to(targetSocket).emit('call-answered', { answer });
    }
  });

  socket.on('ice-candidate', (data) => {
    const { to, candidate } = data;
    const targetSocket = users[to]?.socketId;
    if (targetSocket) {
      io.to(targetSocket).emit('ice-candidate', { candidate });
    }
  });

  socket.on('disconnect', () => {
    console.log('Utilisateur déconnecté:', socket.id);
    // Optionally remove from users if needed
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Serveur en écoute sur le port ${PORT}`);
  if (process.env.NODE_ENV === 'production') {
    console.log(`Site déployé et accessible via l'URL Heroku`);
  } else {
    console.log(`Accédez au site via http://localhost:${PORT}`);
  }
});
