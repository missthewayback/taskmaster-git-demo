// Task data store - in-memory task management

const tasks = [];

// Generate a simple unique ID for each task
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Add a new task
function addTask(title, description = "") {
  const task = {
    id: generateId(),
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

// List all tasks, optionally filter by completion status
function listTasks(filter = "all") {
  if (filter === "done") return tasks.filter((t) => t.completed);
  if (filter === "pending") return tasks.filter((t) => !t.completed);
  return [...tasks];
}

// Delete a task by ID. Returns the deleted task or null if not found.
function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const [deleted] = tasks.splice(index, 1);
  return deleted;
}

// Mark a task as completed. Returns the updated task or null if not found.
function completeTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.completed = true;
  return task;
}

module.exports = {
  tasks,
  generateId,
  addTask,
  listTasks,
  deleteTask,
  completeTask,
};
