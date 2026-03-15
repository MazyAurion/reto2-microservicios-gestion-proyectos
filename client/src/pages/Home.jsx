import React from "react";
import Notifications from "../components/Notifications";
import Chat from "../components/Chat";


function Home() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bienvenido al sistema de gestión de proyectos.</p>

      <div className="cards">
        <div className="card">Módulo de usuarios</div>
        <div className="card">Módulo de proyectos</div>
        <div className="card">Módulo de tareas</div>
      </div>

      <Notifications />
      <Chat />
    </div>
  );
}

export default Home;