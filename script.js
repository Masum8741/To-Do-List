const addTask = () => {

   const taskInput = document.getElementById("taskInput");
  const taskInputvalue = taskInput.value.trim();
  

  if (taskInputvalue !=="") {
   const taskListUl = document.getElementById("taskList");
   const li = document.createElement("li");

   li.innerHTML = '<input type="checkbox" name="" id=""> ' + taskInputvalue + ' <button onclick="deleteTask(this)">Delete</button>';

   taskListUl.appendChild(li);

   taskInput.value = "";
   
  }

  else{
    alert("Please Add a Task");
  }
  

};

const deleteTask = (btn) => {
   const li = btn.parentNode;
   li.parentNode.removeChild(li);
}

const deleteTaskChecked = () => {

   const taskList = document.getElementById("taskList");
   const checkBoxes = document.querySelectorAll('input[type ="checkbox"]:checked');

   checkBoxes.forEach(checkbox => { 
    const li = checkbox.parentNode;
    li.parentNode.removeChild(li);
    
   });
}


