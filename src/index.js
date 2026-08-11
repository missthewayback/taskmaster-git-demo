// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const { addTask, listTasks } = require("./tasks");

const command = process.argv[2];

console.log("TaskMaster v0.1.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command> [args]");
  console.log("Available commands: add, list");
  process.exit(0);
}

// Command routing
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
  case "list": {
    const filter = process.argv[3] || "all";
    const results = listTasks(filter);
    if (results.length === 0) {
      console.log("No tasks found.");
    } else {
      console.log(`Tasks (${results.length}):`);
      results.forEach((t) => {
        const status = t.completed ? "[x]" : "[ ]";
        console.log(`  ${status} ${t.title}`);
      });
    }
    break;
  }
  default:
    console.log(`Unknown command: ${command}`);
    console.log("Available commands: add, list");
    process.exit(1);
}
