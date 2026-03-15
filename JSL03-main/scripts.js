const tasks = [
    { id: 1, title: "Launch Epic Career 🚀", description: "Initial goal", status: "todo" },
    { id: 2, title: "Master JavaScript 💛", description: "Learning core logic", status: "doing" },
    { id: 3, title: "Explore ES6 Features 🚀", description: "Advanced syntax", status: "done" }
];

for (let i = 0; i < 3; i++) {
    const lastTask = tasks[tasks.length - 1];
    const newId = lastTask ? lastTask.id + 1 : 1;

    const title = prompt(`Enter task ${i + 1} title:`);
    const description = prompt(`Enter task ${i + 1} description:`);
    let status = prompt(`Enter task ${i + 1} status (todo, doing, done):`).toLowerCase();

    while (status !== "todo" && status !== "doing" && status !== "done") {
        alert("Invalid status. Please enter 'todo', 'doing', or 'done'.");
        status = prompt(`Enter task ${i + 1} status (todo, doing, done):`).toLowerCase();
    }

    tasks.push({
        id: newId,
        title: title,
        description: description,
        status: status
    });
}

alert("There are enough tasks on your board, please check them in the console.");

console.log("All Tasks:");
console.log(tasks);

const completedTasks = tasks.filter(task => task.status === "done");

console.log("Completed Tasks:");
if (completedTasks.length > 0) {
    console.log(completedTasks);
} else {
    console.log("No tasks completed yet.");
}