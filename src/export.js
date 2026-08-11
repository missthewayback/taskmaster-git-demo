// Export tasks to different formats
const fs = require("fs");

function exportToJSON(tasks, filepath = "tasks.json") {
  fs.writeFileSync(filepath, JSON.stringify(tasks, null, 2), "utf-8");
  return filepath;
}

function exportToCSV(tasks, filepath = "tasks.csv") {
  const header = "ID,Title,Description,Completed,CreatedAt";
  const rows = tasks.map((t) =>
    [t.id, `"${t.title}"`, `"${t.description}"`, t.completed, t.createdAt].join(",")
  );
  fs.writeFileSync(filepath, [header, ...rows].join("\n"), "utf-8");
  return filepath;
}

module.exports = { exportToJSON, exportToCSV };
