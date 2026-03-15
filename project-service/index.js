const express = require("express");
const cors = require("cors");
const projectRoutes = require("./routes/projects");

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Project service running");
});

app.use("/projects", projectRoutes);

app.listen(PORT, () => {
  console.log(`Project service running on http://localhost:${PORT}`);
});