const socketIO = require('socket.io');

class NotificationService {
  constructor(server) {
    this.io = socketIO(server, {
      cors: {
        origin: process.env.CLIENT_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
      }
    });
    
    this.io.on('connection', (socket) => {
      console.log('New client connected');
      
      socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their room`);
      });
      
      socket.on('disconnect', () => {
        console.log('Client disconnected');
      });
    });
  }
  
  // Send notification to specific user
  sendToUser(userId, event, data) {
    this.io.to(userId).emit(event, data);
  }
  
  // Send notification to all users in a room
  sendToRoom(room, event, data) {
    this.io.to(room).emit(event, data);
  }
  
  // Broadcast to all connected clients
  broadcast(event, data) {
    this.io.emit(event, data);
  }
}

module.exports = NotificationService;