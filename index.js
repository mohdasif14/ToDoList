// ✅ Get references to input and button
const btn = document.getElementById("addTaskBtn");
const newTask = document.getElementById("task");
let taskId = 0; // will be used to give unique IDs

// ✅ Load existing tasks from localStorage (if any)
let data = JSON.parse(localStorage.getItem("tasks")) || [];

// ✅ Handle "Add Task" button click
btn.addEventListener("click", (e) => {
   e.preventDefault(); // Prevent form submission / reload
   if (newTask.value.trim() !== "") {
      addTask(newTask.value); // add new task
      newTask.value = "";     // clear input
   }
});

// ---------------- FUNCTIONS ---------------- //

// ✅ Add a task
function addTask(taskText) {
   // Create new task object with text + default "not completed"
   const newTaskObj = { text: taskText, completed: false };

   // Push to data array
   data.push(newTaskObj);

   // Create the DOM structure
   todoStructure(newTaskObj, data.length - 1);

   // Save to localStorage
   localStorage.setItem("tasks", JSON.stringify(data));
}

// ✅ Delete a task
function deleteTask(taskId, index) {
   const task = document.getElementById(`task-${taskId}`);
   if (task) {
      task.remove();          // remove from UI
      data.splice(index, 1);  // remove from array
      localStorage.setItem("tasks", JSON.stringify(data)); // update storage
   }
}

// ✅ Checkbox tick/untick functionality
function checkboxTask(taskId, index) {
   const checkbox = document.getElementById(`chk-${taskId}`);
   const taskLabel = document.querySelector(`label[for="chk-${taskId}"]`);
   const taskItem = document.getElementById(`task-${taskId}`);
   const taskList = document.getElementById("taskList");

   if (checkbox.checked) {
      // mark as completed
      taskLabel.style.textDecoration = "line-through";
      taskLabel.style.color = "gray";
      taskList.appendChild(taskItem);   // move to bottom
      data[index].completed = true;     // update in array
   } else {
      // mark as not completed
      taskLabel.style.textDecoration = "none";
      taskLabel.style.color = "black";
      taskList.insertBefore(taskItem, taskList.firstChild); // move to top
      data[index].completed = false;    // update in array
   }

   // update localStorage
   localStorage.setItem("tasks", JSON.stringify(data));
}

// ✅ Display tasks saved in localStorage on page load
function displayTodo() {
   data.map((element, index) => {
      todoStructure(element, index);
   });
}
displayTodo(); // run immediately when page loads

// ✅ Create task structure (UI part)
function todoStructure(taskObj, index) {
   const taskList = document.getElementById("taskList");
   const currentId = taskId++; // unique id for DOM

   const listItem = document.createElement("li");
   listItem.className = "task";
   listItem.id = `task-${currentId}`;

   // Build the inner HTML with checkbox + label + delete
   listItem.innerHTML = `
      <div class="task-content">
         <input onclick="checkboxTask(${currentId}, ${index})" 
                type="checkbox" id="chk-${currentId}" 
                ${taskObj.completed ? "checked" : ""}> 
         <label for="chk-${currentId}">${taskObj.text}</label>
      </div>
      <button onclick="deleteTask(${currentId}, ${index})" class="delete-btn">Delete</button>
   `;

   // Insert task in correct place
   if (taskList.firstChild) {
      taskList.insertBefore(listItem, taskList.firstChild); // new tasks on top
   } else {
      taskList.appendChild(listItem);
   }

   // If task is already completed, apply line-through immediately
   if (taskObj.completed) {
      const taskLabel = listItem.querySelector("label");
      taskLabel.style.textDecoration = "line-through";
      taskLabel.style.color = "gray";
      taskList.appendChild(listItem); // move completed tasks to bottom
   }
}
