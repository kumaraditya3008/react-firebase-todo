import axios from 'axios';


const url ="https://to-do-app-91057-default-rtdb.asia-southeast1.firebasedatabase.app/";

const getTodos=async()=>{
 try{
  const res = await axios.get(`${url}/todos.json`);
  const todosData=res.data; 
  console.log(todosData);
          if(!todosData) return[];
        return Object.entries(todosData).map(([id,value])=>({id,...value}))}
        catch (error){
            console.error("error fetching todos:",error); 
        ;
}
};
const addTodo=async(todo)=>{
    try{
    const res=await axios.post(`${url}/todos.json`,todo)
    console.log("todo added successfully:",res.data);
    return ({id:res.data.name,...todo});
    }
    catch(error){
        console.error("error adding todo:",error);  

    }
}

const deleteTodo=async(id)=>{
    try{
   const res=await axios.delete(`${url}/todos/${id}.json`)
        console.log("Todo deleted successfully:",res.data);
        return true
    }
    catch(error){
        console.error("error deleting todo:",error);
    };
}

const updateTodo=async (id,updatedFields)=>{
    try{
    const res=await axios.patch(`${url}/todos/${id}.json`,updatedFields)
        console.log("todo updated sucessfully:",res.data);
        return true;
    }
    catch(error){
        console.error("error updating todo:",error);
    }
} 


export {getTodos,addTodo,deleteTodo,updateTodo};