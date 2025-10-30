# CLI based Todo List App

## Description
A simple interactive terminal-based todo list app.

Its capabilities include:
- Adding a task
- Removing a task
- Toggling a task as complete or incomplete

## Packages used in the app
- `inquirer` package is used to handle the interactivity in the terminal
- `chalk` package is used for colored CLI output

## Instructions 
### Setup
1. Install Typescript globally: `npm i -g typescript`
2. Install dependencies: `npm install`
3. Compile the typescript: `tsc`
4. Run the app: `node dist/todo.js` (or `node todo.js` depending on your build output)

### Using the app
- Navigate with the arrow keys and select with Enter.

---
#### To add a task
1. Select the Add action.
<img src="./imgs/add task 1.png">

2. Enter the task text.
<img src="./imgs/add task 2.png">

3. Press Enter — the task is added.
<img src="./imgs/add task 3.png">


---
#### To remove a task
1. Select the Remove action.
<img src="./imgs/remove task 1.png">

2. Choose the task to delete.
<img src="./imgs/remove task 2.png">

3. The task is deleted.
<img src="./imgs/remove task 3.png">

---
#### To toggle completion
1. Select Mark Completion.
<img src="./imgs/toggle 1.png">

2. Choose a task to toggle.
<img src="./imgs/toggle 2.png">

3. The task status is updated.
<img src="./imgs/toggle 3.png">


### Note
Tasks are always displayed above the action menu.