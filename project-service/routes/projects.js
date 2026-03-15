const express = require("express");
const router = express.Router();
const db = require("../db");

// Obtener todos los proyectos
router.get("/", (req, res) => {
  db.query("SELECT * FROM projects", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

// Crear proyecto
router.post("/", (req, res) => {
  const { name, description, status } = req.body;
  const sql = "INSERT INTO projects (name, description, status) VALUES (?, ?, ?)";

  db.query(sql, [name, description, status], async (err, result) => {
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
          message: `Nuevo proyecto creado: ${name}`,
          type: "success"
        })
      });
    } catch (notificationError) {
      console.error("Error enviando notificación:", notificationError.message);
    }

    res.json({
      message: "Proyecto creado correctamente",
      id: result.insertId
    });
  });
});

// Actualizar proyecto
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, description, status } = req.body;
  const sql = "UPDATE projects SET name = ?, description = ?, status = ? WHERE id = ?";

  db.query(sql, [name, description, status, id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Proyecto actualizado" });
  });
});

// Eliminar proyecto
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM projects WHERE id = ?", [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: "Proyecto eliminado" });
  });
});

module.exports = router;