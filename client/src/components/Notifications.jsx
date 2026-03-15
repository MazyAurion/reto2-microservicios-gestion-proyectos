import React, { useEffect, useState } from "react";
import socket from "../socket";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const handleNotification = (data) => {
      setNotifications((prev) => [data, ...prev]);
    };

    socket.on("new_notification", handleNotification);

    return () => {
      socket.off("new_notification", handleNotification);
    };
  }, []);

  return (
    <div className="notifications-box">
      <h2>Notificaciones</h2>

      {notifications.length === 0 ? (
        <p>No hay notificaciones</p>
      ) : (
        <ul className="list">
          {notifications.map((notification, index) => (
            <li key={index} className="card">
              <p><b>Mensaje:</b> {notification.message}</p>
              <p><b>Tipo:</b> {notification.type}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Notifications;