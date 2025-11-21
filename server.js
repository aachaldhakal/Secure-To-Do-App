const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
// Database setup
const db = new sqlite3.Database('./todo.db', (err) => {
if (err) console.error(err.message);
console.log('Connected to SQLite database.');
});
// Create table if it doesn’t exist
db.run(`CREATE TABLE IF NOT EXISTS todos (
id INTEGER PRIMARY KEY AUTOINCREMENT,
task TEXT NOT NULL,
completed INTEGER DEFAULT 0
)`);
// --- CRUD Routes ---
// READ (Get all tasks)
app.get('/tasks', (req, res) => {
db.all('SELECT * FROM todos', [], (err, rows) => {
if (err) return res.status(400).json({ error: err.message });
res.json(rows);
});
});
// CREATE (Add a new task)
app.post('/tasks', (req, res) => {
const { task } = req.body;
if (!task || task.trim() === '') {
return res.status(400).json({ error: 'Task cannot be empty' });
}
// Prevent SQL injection
db.run('INSERT INTO todos (task) VALUES (?)', [task], function (err) {
if (err) return res.status(400).json({ error: err.message });
res.json({ id: this.lastID, task });
});
});
// UPDATE (Mark task as complete/incomplete)
app.put('/tasks/:id', (req, res) => {
const { id } = req.params;
const { completed } = req.body;
db.run('UPDATE todos SET completed = ? WHERE id = ?', [completed, id],
function (err) {
if (err) return res.status(400).json({ error: err.message });
res.json({ message: 'Task updated', changes: this.changes });
});
});
// DELETE (Remove a task)
app.delete('/tasks/:id', (req, res) => {
const { id } = req.params;
db.run('DELETE FROM todos WHERE id = ?', [id], function (err) {
if (err) return res.status(400).json({ error: err.message });
res.json({ message: 'Task deleted', changes: this.changes });
});
});
app.listen(port, () => console.log(`Server running on
http://localhost:${port}`));

