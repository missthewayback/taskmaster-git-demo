// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const { addTask, listTasks, deleteTask, completeTask } = require("./tasks");

const command = process.argv[2];

console.log("TaskMaster v0.2.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command> [args]");
  console.log("Available commands: add, list, delete, done, help");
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
  case "help": {
    console.log("TaskMaster - CLI Task Manager");
    console.log("");
    console.log("Commands:");
    console.log("  add <title> [desc]  Add a new task");
    console.log("  list [filter]       List tasks (all/done/pending)");
    console.log("  delete <id>         Delete a task by ID");
    console.log("  done <id>           Mark a task as completed");
    console.log("  help                Show this help message");
    break;
  }
  default:
    console.log(`Unknown command: ${command}`);
    console.log("Available commands: add, list, delete, done, help");
    process.exit(1);
}
