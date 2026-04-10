const sampleTasks = [
  {
    title: "Complete DBMS assignment",
    completed: false,
    createdAt: new Date("2026-04-10T15:30:00+05:30"),
    dueDate: new Date("2026-04-15"),
    priority: "high"
  },
  {
    title: "Revise Data Structures (Linked List)",
    completed: true,
    createdAt: new Date("2026-04-09T20:00:00+05:30"),
    dueDate: new Date("2026-04-10"),
    priority: "medium"
  },
  {
    title: "Practice LeetCode problems",
    completed: false,
    createdAt: new Date("2026-04-08T23:15:00+05:30"),
    dueDate: new Date("2026-04-20"),
    priority: "high"
  },
  {
    title: "Prepare for internal exam",
    completed: false,
    createdAt: new Date("2026-04-07T14:45:00+05:30"),
    dueDate: new Date("2026-04-18"),
    priority: "high"
  },
  {
    title: "Watch Node.js tutorial",
    completed: true,
    createdAt: new Date("2026-04-06T01:30:00+05:30"),
    dueDate: new Date("2026-04-08"),
    priority: "low"
  },
  {
    title: "Update resume",
    completed: false,
    createdAt: new Date("2026-04-05T16:40:00+05:30"),
    dueDate: new Date("2026-04-25"),
    priority: "medium"
  },
  {
    title: "Read about MongoDB indexing",
    completed: true,
    createdAt: new Date("2026-04-04T21:55:00+05:30"),
    dueDate: new Date("2026-04-06"),
    priority: "medium"
  }
];

module.exports = { data: sampleTasks };