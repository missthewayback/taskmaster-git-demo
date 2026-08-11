// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const { listTasks } = require("./tasks");

const command = process.argv[2];

console.log("TaskMaster v0.1.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command> [args]");
  console.log("Available commands: list");
  process.exit(0);
}

// Command routing (feature branches add cases here)
switch (command) {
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
    console.log("Available commands: list");
    process.exit(1);
}
