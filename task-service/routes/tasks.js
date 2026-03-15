const express = require("express");
const router = express.Router();
const db = require("../db");

// GET - Obtener todas las tareas
router.get("/", (req, res) => {
  const sql = "SELECT * FROM tasks";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// POST - Crear tarea
router.post("/", (req, res) => {
  const { title, status, project_id, user_id } = req.body;
  const sql = "INSERT INTO tasks (title, status, project_id, user_id) VALUES (?, ?, ?, ?)";

  db.query(sql, [title, status, project_id, user_id], async (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    try {
      await fetch("http://localhost:3004/notify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: `Nueva tarea creada: ${title}`,
          type: "success"
        })
      });
    } catch (notificationError) {
      console.error("Error enviando notificación:", notificationError.message);
    }

    res.json({
      message: "Tarea creada correctamente",
      id: result.insertId
    });
  });
});

// PUT - Actualizar tarea
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, status, project_id, user_id } = req.body;
  const sql = "UPDATE tasks SET title = ?, status = ?, project_id = ?, user_id = ? WHERE id = ?";

  db.query(sql, [title, status, project_id, user_id, id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Tarea actualizada correctamente" });
  });
});

// DELETE - Eliminar tarea
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Tarea eliminada correctamente" });
  });
});

module.exports = router;