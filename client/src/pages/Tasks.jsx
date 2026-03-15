import React, { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("");
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadTasks = () => {
    fetch("http://localhost:3003/tasks")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error("Error al cargar tareas:", error));
  };

  const loadUsers = () => {
    fetch("http://localhost:3001/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error al cargar usuarios:", error));
  };

  const loadProjects = () => {
    fetch("http://localhost:3002/projects")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error("Error al cargar proyectos:", error));
  };

  useEffect(() => {
    loadTasks();
    loadUsers();
    loadProjects();
  }, []);

  const resetForm = () => {
    setTitle("");
    setStatus("");
    setProjectId("");
    setUserId("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !status || !projectId || !userId)
    {
      alert("Todos los campos son obligatorios");
      return;
    }

    const taskData = {
      title,
      status,
      project_id: projectId,
      user_id: userId
    };

    if (editingId === null) {
      fetch("http://localhost:3003/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
      })
        .then((response) => response.json())
        .then(() => {
          loadTasks();
          resetForm();
        })
        .catch((error) => console.error("Error al agregar tarea:", error));
    } else {
      fetch(`http://localhost:3003/tasks/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
      })
        .then((response) => response.json())
        .then(() => {
          loadTasks();
          resetForm();
        })
        .catch((error) => console.error("Error al actualizar tarea:", error));
    }
  };

  const handleEdit = (task) => {
    setTitle(task.title);
    setStatus(task.status);
    setProjectId(String(task.project_id));
    setUserId(String(task.user_id));
    setEditingId(task.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar esta tarea?");
    if (!confirmDelete) return;

    fetch(`http://localhost:3003/tasks/${id}`, {
      method: "DELETE"
    })
      .then((response) => response.json())
      .then(() => {
        loadTasks();
        if (editingId === id) {
          resetForm();
        }
      })
      .catch((error) => console.error("Error al eliminar tarea:", error));
  };

  const getUserName = (id) => {
    const user = users.find((u) => u.id === id);
    return user ? user.name : id;
  };

  const getProjectName = (id) => {
    const project = projects.find((p) => p.id === id);
    return project ? project.name : id;
  };

  return (
    <div>
      <h1>Tareas</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
  <option value="">Selecciona estado</option>
  <option value="Pendiente">Pendiente</option>
  <option value="En progreso">En progreso</option>
  <option value="Completada">Completada</option>
</select>

        <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
          <option value="">Selecciona un proyecto</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>

        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="">Selecciona un usuario</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        <button type="submit">
          {editingId === null ? "Agregar tarea" : "Actualizar tarea"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancelar
          </button>
        )}
      </form>

      <ul className="list">
        {tasks.map((task) => (
          <li key={task.id} className="card">
            <h3>{task.title}</h3>
            <p>
              <b>Estado:</b>{" "}
              <span className={`status ${task.status.replace(" ", "-")}`}>
                {task.status}
              </span>
            </p>
            <p><b>Proyecto:</b> {getProjectName(task.project_id)}</p>
            <p><b>Usuario:</b> {getUserName(task.user_id)}</p>

            <div className="actions">
              <button onClick={() => handleEdit(task)}>Editar</button>
              <button onClick={() => handleDelete(task.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;