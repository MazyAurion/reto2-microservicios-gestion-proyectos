const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "host.docker.internal",
  user: "root",
  password: "U@cj105870",
  database: "reto1_gestion_proyectos"
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
    return;
  }
  console.log("Task service connected to database");
});

module.exports = connection;