const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/users");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("User service running");
});

app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`User service running on http://localhost:${PORT}`);
});