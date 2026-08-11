// Task data store - in-memory task management
// Feature branches will add: addTask(), listTasks(), deleteTask()

const tasks = [];

// Generate a simple unique ID for each task
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// List all tasks, optionally filter by completion status
function listTasks(filter = "all") {
  if (filter === "done") return tasks.filter((t) => t.completed);
  if (filter === "pending") return tasks.filter((t) => !t.completed);
  return [...tasks];
}

module.exports = {
  tasks,
  generateId,
  listTasks,
};
