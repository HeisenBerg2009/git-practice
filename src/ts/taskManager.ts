type TaskStatus = "todo" | "in_progress" | "done";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo?: number;
}

let users: User[] = [];
let tasks: Task[] = [];

function addUser(name: string, email: string): User {
  const newUser: User = {
    id: users.length + 1,
    name: name,
    email: email,
  };
  users.push(newUser);
  return newUser;
}

function createTask(title: string, description: string): Task {
  const newTask: Task = {
    id: tasks.length + 1,
    title: title,
    description: description,
    status: "todo",
  };
  tasks.push(newTask);
  return newTask;
}

function assignTask(taskId: number, userId: number): boolean {
  const task = tasks.find((t) => t.id === taskId);
  const user = users.find((u) => u.id === userId);

  if (!task || !user) {
    return false;
  }

  task.assignedTo = userId;
  return true;
}

function updateTaskStatus(taskId: number, newStatus: TaskStatus): boolean {
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return false;
  }

  task.status = newStatus;
  return true;
}

function deleteTask(taskId: number): boolean {
  const initialLength = tasks.length;

  tasks = tasks.filter((t) => t.id !== taskId);

  return tasks.length < initialLength;
}

function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((t) => t.status === status);
}

const user1 = addUser("აკულა", "akula@college.ge");
const user2 = addUser("მირცხუ", "mirtskhu@college.ge");

const task1 = createTask(
  "TypeScript-ის სწავლა",
  "უნდა გავიარო ლევანის დავალება",
);
const task2 = createTask(
  "ზუგდიდში წასვლა",
  "უნდა ვივარჯიშო ქირიასთან და ავიღო პრავა",
);

assignTask(task1.id, user1.id);

updateTaskStatus(task2.id, "in_progress");

console.log("ყველა მომხმარებელი:", users);
console.log("ყველა დავალება:", tasks);
console.log(
  "მხოლოდ პროცესში მყოფი დავალებები:",
  getTasksByStatus("in_progress"),
);
