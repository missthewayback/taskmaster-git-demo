// Task data store - in-memory task management
// Feature branches will add: addTask(), listTasks(), deleteTask()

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

module.exports = {
  tasks,
  generateId,
  addTask,
};
