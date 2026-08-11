// TaskMaster - CLI Task Manager
// Entry point - command dispatcher

const command = process.argv[2];

console.log("TaskMaster v0.1.0");
console.log("===================");

if (!command) {
  console.log("Usage: node src/index.js <command>");
  console.log("Available commands: (coming in feature branches)");
  process.exit(0);
}

// Command routing (feature branches add cases here)
switch (command) {
  default:
    console.log(`Unknown command: ${command}`);
    console.log("Available commands will be added via feature branches.");
    process.exit(1);
}
