import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadProjects = () => {
    fetch("http://localhost:3002/projects")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error("Error al cargar proyectos:", error));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setStatus("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !status.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const projectData = { name, description, status };

    if (editingId === null) {
      fetch("http://localhost:3002/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(projectData)
      })
        .then((response) => response.json())
        .then(() => {
          loadProjects();
          resetForm();
        })
        .catch((error) => console.error("Error al agregar proyecto:", error));
    } else {
      fetch(`http://localhost:3002/projects/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(projectData)
      })
        .then((response) => response.json())
        .then(() => {
          loadProjects();
          resetForm();
        })
        .catch((error) => console.error("Error al actualizar proyecto:", error));
    }
  };

  const handleEdit = (project) => {
    setName(project.name);
    setDescription(project.description);
    setStatus(project.status);
    setEditingId(project.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar este proyecto?");
    if (!confirmDelete) return;

    fetch(`http://localhost:3002/projects/${id}`, {
      method: "DELETE"
    })
      .then((response) => response.json())
      .then(() => {
        loadProjects();
        if (editingId === id) {
          resetForm();
        }
      })
      .catch((error) => console.error("Error al eliminar proyecto:", error));
  };

  return (
    <div>
      <h1>Proyectos</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Nombre del proyecto"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Estado"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button type="submit">
          {editingId === null ? "Agregar proyecto" : "Actualizar proyecto"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancelar
          </button>
        )}
      </form>

      <ul className="list">
        {projects.map((project) => (
          <li key={project.id} className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p><b>Estado:</b> {project.status}</p>

            <div className="actions">
              <button onClick={() => handleEdit(project)}>Editar</button>
              <button onClick={() => handleDelete(project.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;