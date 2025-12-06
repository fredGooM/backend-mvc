// public/app.js

// URL de l'API backend (MVC)
const API_URL = "http://localhost:4002/tasks";

const statusEl = document.getElementById("status");
const tasksListEl = document.getElementById("tasks-list");
const addTaskBtn = document.getElementById("add-task-btn");
const refreshBtn = document.getElementById("refresh-btn");
const taskTitleInput = document.getElementById("task-title");

// Charger les tâches depuis l'API
async function loadTasks() {
  statusEl.textContent = "Chargement des tâches...";
  tasksListEl.innerHTML = "";

  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Réponse HTTP non valide : " + res.status);
    }

    const tasks = await res.json();

    if (!Array.isArray(tasks) || tasks.length === 0) {
      statusEl.textContent = "Aucune tâche pour le moment.";
      return;
    }

    statusEl.textContent = `Tâches chargées : ${tasks.length}`;

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item";

      const mainDiv = document.createElement("div");
      mainDiv.className = "task-main";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = !!task.done;
      checkbox.addEventListener("change", () => {
        toggleTask(task.id, !task.done);
      });

      const textDiv = document.createElement("div");

      const titleEl = document.createElement("div");
      titleEl.className = "task-title" + (task.done ? " done" : "");
      titleEl.textContent = task.title;

      const metaEl = document.createElement("div");
      metaEl.className = "task-meta";
      if (task.created_at) {
        const date = new Date(task.created_at);
        metaEl.textContent = "Créée le " + date.toLocaleString("fr-FR");
      } else {
        metaEl.textContent = "Sans date";
      }

      textDiv.appendChild(titleEl);
      textDiv.appendChild(metaEl);

      mainDiv.appendChild(checkbox);
      mainDiv.appendChild(textDiv);

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "task-actions";

      const toggleBtn = document.createElement("button");
      toggleBtn.className = "btn-toggle" + (task.done ? " done" : "");
      toggleBtn.textContent = task.done ? "Marquer à faire" : "Marquer fait";
      toggleBtn.addEventListener("click", () => {
        toggleTask(task.id, !task.done);
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-delete";
      deleteBtn.textContent = "Supprimer";
      deleteBtn.addEventListener("click", () => {
        deleteTask(task.id);
      });

      actionsDiv.appendChild(toggleBtn);
      actionsDiv.appendChild(deleteBtn);

      li.appendChild(mainDiv);
      li.appendChild(actionsDiv);

      tasksListEl.appendChild(li);
    });
  } catch (err) {
    console.error("Erreur lors du chargement des tâches :", err);
    statusEl.textContent =
      "Erreur lors du chargement des tâches. Vérifie que l'API MVC tourne bien.";
  }
}

// Ajouter une tâche
async function addTask() {
  const title = taskTitleInput.value.trim();

  if (!title) {
    alert("Merci de saisir un titre de tâche.");
    return;
  }

  statusEl.textContent = "Ajout de la tâche...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title })
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error("HTTP " + res.status + " – " + text);
    }

    taskTitleInput.value = "";
    await loadTasks();
  } catch (err) {
    console.error("Erreur lors de l'ajout de la tâche :", err);
    statusEl.textContent =
      "Erreur lors de l'ajout de la tâche : " + err.message;
  }
}

// Basculer l'état (done / pas done)
async function toggleTask(id, newDone) {
  statusEl.textContent = "Mise à jour de la tâche...";

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ done: newDone })
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error("HTTP " + res.status + " – " + text);
    }

    await loadTasks();
  } catch (err) {
    console.error("Erreur lors de la mise à jour de la tâche :", err);
    statusEl.textContent =
      "Erreur lors de la mise à jour de la tâche : " + err.message;
  }
}

// Supprimer une tâche
async function deleteTask(id) {
  if (!confirm("Supprimer cette tâche ?")) return;

  statusEl.textContent = "Suppression de la tâche...";

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error("HTTP " + res.status + " – " + text);
    }

    await loadTasks();
  } catch (err) {
    console.error("Erreur lors de la suppression de la tâche :", err);
    statusEl.textContent =
      "Erreur lors de la suppression de la tâche : " + err.message;
  }
}

// Écouteurs d'événements
addTaskBtn.addEventListener("click", addTask);
refreshBtn.addEventListener("click", loadTasks);
taskTitleInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Chargement initial
loadTasks();
