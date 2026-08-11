// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const { addTask } = require("./tasks");

const command = process.argv[2];

console.log("TaskMaster v0.1.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command> [args]");
  console.log("Available commands: add");
  process.exit(0);
}

// Command routing (feature branches add cases here)
switch (command) {
  case "add": {
    const title = process.argv[3];
    if (!title) {
      console.log("Error: Task title is required.");
      console.log("Usage: node src/index.js add \"Buy groceries\"");
      process.exit(1);
    }
    const description = process.argv[4] || "";
    const task = addTask(title, description);
    console.log(`Task added: [${task.id}] ${task.title}`);
    break;
  }
  default:
    console.log(`Unknown command: ${command}`);
    console.log("Available commands: add");
    process.exit(1);
}
