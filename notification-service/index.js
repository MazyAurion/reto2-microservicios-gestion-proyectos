const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = 3004;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Notification service running");
});

app.post("/notify", (req, res) => {
  const { message, type } = req.body;

  io.emit("new_notification", {
    message: message || "Nueva notificación",
    type: type || "info",
    timestamp: new Date()
  });

  res.json({ message: "Notificación enviada correctamente" });
});

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.on("chat_message", (data) => {
    console.log("Mensaje recibido en servidor:", data);

    io.emit("chat_message", {
      user: data.user || "Usuario",
      message: data.message || "",
      timestamp: new Date()
    });
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Notification service running on http://localhost:${PORT}`);
});