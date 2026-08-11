// Task data store - in-memory task management
// Feature branches will add: addTask(), listTasks(), deleteTask()

const tasks = [];

// Generate a simple unique ID for each task
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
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
  deleteTask,
  completeTask,
};
