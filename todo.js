let input = prompt("What would you like to do?");
const todos = ['Collect Chicken Eggs', 'Clean Litter Box'];

while (input !== "quit" && input !== "q") {

    if (input === "list") {
        console.log("**********");
        for (let i = 0; i < todos.length; i++) {
            console.log(`${i}: ${todos[i]}`);
        }
        console.log("**********");
    }

    else if (input === "new") {
        const newTodo = prompt("Enter new todo:");
        todos.push(newTodo);
        console.log(`${newTodo} added to the list!`);
    }

    else if (input === "delete") {
        const index = parseInt(prompt("Enter index to delete:"));
        if (!isNaN(index) && index >= 0 && index < todos.length) {
            const deleted = todos.splice(index, 1);
            console.log(`Deleted: ${deleted}`);
        } else {
            console.log("Invalid index!");
        }
    }

    input = prompt("What would you like to do?");
}

console.log("OK, You Quit The App!");





// User Manual (Simple Instructions)

// How to use the TODO List App

// Open the HTML file in a browser.

// You will see a popup asking:
// “What would you like to do?”

// You can type any of these commands:

// 🔹 1. Type list → Show all todos

// Shows all items with numbers.

// 🔹 2. Type new → Add a new todo

// It will ask:
// 👉 "Enter new todo:"
// You type your task.

// 🔹 3. Type delete → Remove a todo

// It will ask:
// 👉 "Enter index to delete:"
// Enter the number shown in the list.

// 🔹 4. Type quit or q → Exit

// The program stops.