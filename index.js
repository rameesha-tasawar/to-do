let todos = [];

 function AddTodo() {
    try {
        const todoRef = document.querySelector("#todo");
        const todo = todoRef.value;
        todos.push(todo);
        todoRef.value = "";
        refreshTodosDom();
    } catch (err) {
        alert("Something went wrong");
    }
 }

 function deleteTodo(index) {
    todos = todos.filter((td, indexToRemove)=> {
        if(indexToRemove != index){
            return td;
        }
    });
    
    refreshTodosDom();
 }
function editTodo(index){
    const newVal = prompt("Edit your to do:", todos[index]);
    todos = todos.map((td, currentIndex)=> {
        if(currentIndex == index){
            return newVal;
        }
        return td;
    });
    
    refreshTodosDom();
}

 function refreshTodosDom() {
    const todosDivRef = document.querySelector("#todos");
    todosDivRef.innerHTML="";
    todos.map((td, index) => {
        todosDivRef.innerHTML = todosDivRef.innerHTML + 
        `<br><div>${td} 
        <button onclick="editTodo(${index});">Edit</button>
        <button onclick="deleteTodo(${index});">Delete</button>
        </div>`;
    });
 }