// src/server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "API ToDo List MVC OK" });
});

// Routes pour /tasks
app.use("/tasks", taskRoutes);

const port = Number(process.env.PORT || 4002);

app.listen(port, () => {
  console.log(`Serveur ToDo MVC démarré sur http://localhost:${port}`);
});
