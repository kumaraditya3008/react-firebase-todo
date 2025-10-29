import { useEffect, useState } from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Add from "./pages/add";
import List from "./pages/list";
import Edit from "./pages/edit";
import {getTodos,addTodo,deleteTodo,updateTodo} from "./firebaseApi";


export default function App() {
  
  const [tasks, setTasks] = useState([]);

  useEffect(()=>{
    const fetchtodos=async()=>{
      const todos= await getTodos();
      setTasks(todos);
    };
    fetchtodos();
  },[]);
  

 const handleAdd= async (newTask)=>{
     const addedTodo=await addTodo(newTask);
    
    setTasks([...tasks, addedTodo]);

  }

  const handleDelete=async(id)=>{
    const deleted=await deleteTodo(id);
    if(deleted)
    setTasks(tasks.filter((t)=>t.id !==id))
  }

  const handleEdit=async(id,updatedFields)=>{
    const updated=await updateTodo(id,updatedFields);
    if(updated){
      setTasks(tasks.map((t)=> t.id===id ? {...t,...updatedFields}: t) )
    
    }
  }

  return (
    <Router>
      <Routes>
        <Route path="/add" element={<Add onAdd={handleAdd}/>} />
        <Route path="/" element={<List listTasks={tasks} onDelete={handleDelete}/>} />
        <Route path="/edit/:id" element={<Edit onEdit={handleEdit} tasks={tasks}/>}/>
      </Routes>

      </Router>
  );
}
