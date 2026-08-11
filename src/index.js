// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const { deleteTask, completeTask } = require("./tasks");

const command = process.argv[2];

console.log("TaskMaster v0.1.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command> [args]");
  console.log("Available commands: delete, done");
  process.exit(0);
}

// Command routing (feature branches add cases here)
switch (command) {
  case "delete": {
    const id = process.argv[3];
    if (!id) {
      console.log("Error: Task ID is required.");
      console.log("Usage: node src/index.js delete <task-id>");
      process.exit(1);
    }
    const deleted = deleteTask(id);
    if (deleted) {
      console.log(`Task deleted: [${deleted.id}] ${deleted.title}`);
    } else {
      console.log(`Error: No task found with ID "${id}".`);
      process.exit(1);
    }
    break;
  }
  case "done": {
    const id = process.argv[3];
    if (!id) {
      console.log("Error: Task ID is required.");
      console.log("Usage: node src/index.js done <task-id>");
      process.exit(1);
    }
    const task = completeTask(id);
    if (task) {
      console.log(`Task completed: [${task.id}] ${task.title}`);
    } else {
      console.log(`Error: No task found with ID "${id}".`);
      process.exit(1);
    }
    break;
  }
  default:
    console.log(`Unknown command: ${command}`);
    console.log("Available commands: delete, done");
    process.exit(1);
}
