const todos =[{task:"workout",done: false },
    {task:"study",done: true },
    {task:"watering plants",done: true}

 ];

 function addTask(taskText){
todos.push({task:taskText,done:false})
render()
 }

 function deleteTask(index){
    todos.splice(index,1);
    render()
 }

 function editTask(index,newtext){
    todos[index].task= newtext;
    render()
 }

 function markdone(index){
    todos[index].done=true;
    render()
 }

 function showtask(){
    for(let i=0;i<todos.length;i++){
        let status=todos[i].done?"true":"false"
        
      console.log(i+":"+todos[i].task +" "+status);
    }
 }


 // dom manipulation
 function addTaskFromUI(){
   let text = document.getElementById("taskInput").value
   addTask(text)
   console.log(todos)
 }

 function deleteFromUI(){
   let index = Number(document.getElementById("deleteIndex").value)
   deleteTask(index)
   console.log(todos)
 }

 function editFromUI(){
   let index = Number(document.getElementById("editIndex").value)
    let newtext = document.getElementById("editText").value
   editTask(index,newtext)
   console.log(todos)
 }


 function markDoneFromUI(){
   let index = Number(document.getElementById("doneIndex").value)
   markdone(index)
   console.log(todos)
 }

 // render task (show it in actal screen non in cosole)
 function render(){
   let list = document.getElementById("taskList")
   list.innerHTML = ""
   todos.forEach(function(todo){
     let li = document.createElement("li")
     li.textContent = todo.task
      list.appendChild(li)
   });
 }

render()
//  addTask("buying grocereis");
//  console.log(todos)
//  deleteTask(1)
//  console.log(todos)
//  editTask(1,"playing")
//  console.log(todos)
//  markdone(0)
//  console.log(todos)

// showtask()