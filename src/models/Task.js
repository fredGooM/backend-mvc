// src/models/Task.js
const pool = require("../config/db");

class Task {
  static async findAll() {
    const result = await pool.query(
      "SELECT * FROM tasks ORDER BY id ASC"
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1",
      [id]
    );
    return result.rows[0] || null;
  }

  static async create(title) {
    const result = await pool.query(
      `INSERT INTO tasks (title, done)
       VALUES ($1, $2)
       RETURNING *`,
      [title, false]
    );
    return result.rows[0];
  }

  static async update(id, fields) {
    const existing = await this.findById(id);
    if (!existing) return null;

    const newTitle =
      typeof fields.title === "string" && fields.title.trim() !== ""
        ? fields.title.trim()
        : existing.title;

    const newDone =
      typeof fields.done === "boolean" ? fields.done : existing.done;

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1,
           done = $2
       WHERE id = $3
       RETURNING *`,
      [newTitle, newDone, id]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0] || null;
  }
}

module.exports = Task;
