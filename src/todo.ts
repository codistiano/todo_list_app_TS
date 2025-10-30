import inquirer from "inquirer";
import chalk from "chalk";

interface TodoItem {
  task: string;
  isCompleted: boolean;
}

let todoList: TodoItem[] = [];

const display = () => {
  console.clear();
  console.log(chalk.cyanBright("you todo list:\n"));

  if (todoList.length === 0) console.log(chalk.yellow("no tasks yet."));

  todoList.forEach((todo, i) => {
    let stat = todo.isCompleted ? chalk.green("X") : " ";
    console.log(`${i + 1}. [${stat}] ${todo.task}`);
  });
  console.log("\n");
};

const add = (task: string) => {
  todoList.push({ task, isCompleted: false });
};

const remove = (taskIdx: number) => {
  let task = todoList[taskIdx]?.task;
  if (task)
    todoList = todoList.filter((taskObj) => {
      if (taskObj.task !== task) return taskObj;
    });
};

async function main() {
  while (true) {

    const { action } = await inquirer.prompt({
      name: "action",
      type: "list",
      message: "Choose an action: ",
      choices: ["Display", "Add", "Remove", "Mark Completion", "Exit"],
    });

    if (action === "Add") {
      const { task } = await inquirer.prompt({
        name: "task",
        type: "input",
        message: "Enter task: ",
      });
      add(task);
    } 
    else if (action === "Remove") {
      if (todoList.length === 0) continue;
      const { idx } = await inquirer.prompt({
        name: "idx",
        type: "list",
        message: "Select task to remove: ",
        choices: todoList.map((t, i) => ({ name: t.task, value: i })),
      });
      remove(idx);
    } 
    else if (action === "Mark Completion") {
      if (todoList.length === 0) continue;
      const { idx } = await inquirer.prompt({
        name: "idx",
        type: "list",
        message: "Select task to mark as complete:",
        choices: todoList.map((t, i) => ({ name: t.task, value: i })),
      });
      const todo = todoList[idx];
      if (todo) todo.isCompleted = !todo.isCompleted;
    } 
    else if (action === "Exit") {
      console.log(chalk.green("Program terminated!"));
      break;
    }
  }
}

main();
