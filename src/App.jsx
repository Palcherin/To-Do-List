import React from "react";
import './App.css';
import { useState } from "react";


function App() {
const [toDoList, setToDoList] = useState([]);
const [newTask, setNewTask] = useState("");

const handleChange = (event) => {
  setNewTask(event.target.value);
};
const completeTask=(id)=>{
  setToDoList(
    toDoList.map((task)=>{
      if (task.id===id){
        return{...task, completed:true};
      }
      return task;
    })
  )
}

const addTask = () => {
  const task={
    id:toDoList.length===0 ? 1 : toDoList[toDoList.length -1].id +1,
    taskName:newTask
  };
  setToDoList([...toDoList, task]);
  setNewTask("");
}
const deleteTask = (id) => {
  setToDoList(toDoList.filter((task) => task.id !== id));
};

  return (
    <div className="flex justify-between items-center max-w-4xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
      <div className="w-50% flex mb-4">
        <input onChange={handleChange} className="flex-1 px-3 py-2 bg-gray-100 rounded-md outline-none" type="text" placeholder="Add a new task..." />
        <button className="px-4 py-2 bg-blue-600  rounded-md hover:bg-blue-700" onClick={addTask}>Add</button>
      </div>
      <div className="w-1/2 space-y-3">  
          {toDoList.map((task)=>{
            return<div key={task.id}
            className="justify-between items-center p-3 rounded-md bg-gray-50">  
          {task.completed===true ? (
            <h1 style={{color:'green',background:'lightgreen', textDecoration:'line-through'}}>{task.taskName}</h1>
          ) : (
            <h1 style={{color:'red'}}>{task.taskName}</h1>
          )}
             <button className="text-sm  bg-red-500 px-2 py-1 rounded hover:bg-red-600" onClick={() => deleteTask(task.id)}>Delete</button>
             <input className="p-2" type="checkbox"  onChange={() => completeTask(task.id)}/>
            
            </div>;
       
          })}
       
      </div>
    
    </div>);
}

export default App;