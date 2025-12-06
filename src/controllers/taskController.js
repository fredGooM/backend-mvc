// src/controllers/taskController.js
const Task = require("../models/Task");

exports.getAllTasks = async (req, res) => {
  try {
    // Get tache principale
    const tasks = await Task.findAll();
    res.json(tasks);
  } catch (err) {
    console.error("Erreurs getAllTasks :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.getTaskById = async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id invalide" });
  }

  try {
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: "Tâche non trouvée" });
    }
    res.json(task);
  } catch (err) {
    console.error("Erreur getTaskById :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.createTask = async (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res
      .status(400)
      .json({ error: "Le champ 'title' est obligatoire." });
  }

  try {
    const task = await Task.create(title.trim());
    res.status(201).json(task);
  } catch (err) {
    console.error("Erreur createTask :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.updateTask = async (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id invalide" });
  }

  try {
    const updated = await Task.update(id, { title, done });
    if (!updated) {
      return res.status(404).json({ error: "Tâche non trouvée" });
    }
    res.json(updated);
  } catch (err) {
    console.error("Erreur updateTask :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

exports.deleteTask = async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id invalide" });
  }

  try {
    const deleted = await Task.delete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Tâche non trouvée" });
    }
    res.json({ success: true, deleted });
  } catch (err) {
    console.error("Erreur deleteTask :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};
