const express = require("express");
const router = express.Router();
const db = require("../db");

// GET - Obtener todos los usuarios
router.get("/", (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// POST - Crear usuario
router.post("/", (req, res) => {
  const { name, email, role } = req.body;
  const sql = "INSERT INTO users (name, email, role) VALUES (?, ?, ?)";

  db.query(sql, [name, email, role], async (err, result) => {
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
          message: `Nuevo usuario registrado: ${name}`,
          type: "info"
        })
      });
    } catch (notificationError) {
      console.error("Error enviando notificación:", notificationError.message);
    }

    res.json({
      message: "Usuario creado correctamente",
      id: result.insertId
    });
  });
});

// PUT - Actualizar usuario
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;
  const sql = "UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?";

  db.query(sql, [name, email, role, id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Usuario actualizado correctamente" });
  });
});

// DELETE - Eliminar usuario
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Usuario eliminado correctamente" });
  });
});

module.exports = router;