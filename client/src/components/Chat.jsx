import React, { useEffect, useState } from "react";
import socket from "../socket";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState("Mazy");

  useEffect(() => {
    const onConnect = () => {
      console.log("Socket conectado:", socket.id);
    };

    const onChatMessage = (data) => {
      console.log("Mensaje recibido en React:", data);
      setMessages((prev) => [...prev, data]);
    };

    socket.on("connect", onConnect);
    socket.on("chat_message", onChatMessage);

    return () => {
      socket.off("connect", onConnect);
      socket.off("chat_message", onChatMessage);
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    console.log("Enviando mensaje:", { user, message });

    socket.emit("chat_message", {
      user,
      message
    });

    setMessage("");
  };

  return (
    <div className="chat-box-container">
      <h2>Chat en tiempo real</h2>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <p>No hay mensajes todavía</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="card">
              <p><b>{msg.user}:</b> {msg.message}</p>
            </div>
          ))
        )}
      </div>

      <form onSubmit={sendMessage} className="form">
        <input
          type="text"
          placeholder="Tu nombre"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="text"
          placeholder="Escribe un mensaje"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Chat;