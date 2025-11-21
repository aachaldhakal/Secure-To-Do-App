const apiUrl = '/tasks';
// Fetch all tasks
async function fetchTasks() {
const res = await fetch(apiUrl);
const tasks = await res.json();
const list = document.getElementById('taskList');
list.innerHTML = '';
tasks.forEach(t => {
const li = document.createElement('li');
li.textContent = t.task;
if (t.completed) li.classList.add('completed');
const toggleBtn = document.createElement('button');
toggleBtn.textContent = t.completed ? 'Undo' : 'Done';
toggleBtn.onclick = () => toggleTaskCompletion(t.id, t.completed);
const delBtn = document.createElement('button');
delBtn.textContent = 'Delete';
delBtn.onclick = () => deleteTask(t.id);
li.appendChild(toggleBtn);
li.appendChild(delBtn);
list.appendChild(li);
});
}
// Add new task
async function addTask() {
const input = document.getElementById('taskInput');
const task = input.value.trim();
if (!task) {
alert('Task cannot be empty');
return;
}
// Sanitize input to prevent XSS
const safeTask = task.replace(/[<>"']/g, "");
await fetch(apiUrl, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ task: safeTask })
});
input.value = '';
fetchTasks();
}
// Toggle completion
async function toggleTaskCompletion(id, completed) {
await fetch(`${apiUrl}/${id}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ completed: !completed })
});
fetchTasks();
}
// Delete task
async function deleteTask(id) {
await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
fetchTasks();
}
fetchTasks();