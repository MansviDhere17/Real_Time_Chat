const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

let clients = [];

wss.on('connection', function connection(ws) {
  clients.push(ws);
  console.log("🟢 New client connected");

  ws.on('message', function incoming(message) {
    const text = message.toString('utf-8');
    console.log("📩 Received:", text);

    const broadcast = JSON.stringify({ message: text });

    // ✅ Broadcast to all clients
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(broadcast);
      }
    });

    // ✅ Send server reply back to just the sender
    const reply = JSON.stringify({ message: `✅ Server reply: You said "${text}"` });
    ws.send(reply);
  });

  ws.on('close', () => {
    console.log("🔴 Client disconnected");
    clients = clients.filter(client => client !== ws);
  });
});

console.log("✅ WebSocket server running on ws://localhost:8080");
