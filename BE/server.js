const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const DB_FILE = path.resolve(__dirname, process.env.DB_FILE || 'db.json');

app.use(cors());
app.use(express.json());

// Helper to read db
const readDB = async () => {
  const data = await fs.readFile(DB_FILE, 'utf-8');
  return JSON.parse(data);
};

// Helper to write db
const writeDB = async (data) => {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
};

// GET all tasks
app.get('/tasks', async (req, res) => {
  const db = await readDB();
  res.json(db.tasks);
});

// POST a new task
app.post('/tasks', async (req, res) => {
  const db = await readDB();
  const newTask = { id: Date.now(), ...req.body };
  db.tasks.push(newTask);
  await writeDB(db);
  res.status(201).json(newTask);
});

// PATCH a task
app.patch('/tasks/:id', async (req, res) => {
  const db = await readDB();
  const taskId = parseInt(req.params.id);
  const taskIndex = db.tasks.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return res.status(404).json({ message: 'Task not found' });

  db.tasks[taskIndex] = { ...db.tasks[taskIndex], ...req.body };
  await writeDB(db);
  res.json(db.tasks[taskIndex]);
});

// GET all users
app.get('/users', async (req, res) => {
  const db = await readDB();
  res.json(db.users);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
