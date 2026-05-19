// Function to add a new task to the list
function addTask() {
    // Get the input field element using its ID
    let input = document.getElementById("taskInput");

    // Get the value entered by the user
    let taskText = input.value;

    // Check if the input field is empty
    if (taskText === "") {
        alert("Please enter a task!"); // Show alert message
        return; // Stop the function execution
    }

    // Create a new <li> (list item) element
    let li = document.createElement("li");

    // Set the task text and add a delete button inside the list item
    li.innerHTML = taskText + " <span class='delete' onclick='deleteTask(this)'>❌</span>";

    // Add the new list item to the task list
    document.getElementById("taskList").appendChild(li);

    // Clear the input field after adding the task
    input.value = "";
}

// Function to delete a task from the list
function deleteTask(element) {
    element.parentElement.remove();
}