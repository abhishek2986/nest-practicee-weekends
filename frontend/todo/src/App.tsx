import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [todo, settodo] = useState([])
  const [inputodo,setInputtodo]=useState("")
  const[EditIndex,setEditIndex]=useState("")
const fetchdata=async()=>{
try{
  const response=await axios.get("http://localhost:3000/todo");
if(response){
  settodo(response.data)
 }  console.log(response.data)
}catch(error){
  console.log(error);
}
}
const deletedata=async(id:string)=>{
  try{
  const response=await axios.delete(`http://localhost:3000/todo/${id}`);
  }catch(error){
    console.log(error);
  }
  fetchdata();
}

const handleInputChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
setInputtodo(e.target.value)
console.log(inputodo);
}
const addtodoData=async(e:React.FormEvent<HTMLFormElement>)=>{
  e.preventDefault()
try{
  if(!EditIndex){
    const response=await axios.post("http://localhost:3000/todo",{todo:inputodo})
  if(response){
    fetchdata();
  }
  }else{
    const response=await axios.put("http://localhost:3000/todo",{id:EditIndex,todo:inputodo})
    setInputtodo("")
    setEditIndex("")
      if(response){
    fetchdata();
  }
  }
}catch(error){
  console.log(error); 
}
}

const handleEdit=(curele:{id:string,todo:string})=>{
  const id=curele.id
setEditIndex(id);
setInputtodo(curele.todo)
}
useEffect(()=>{
fetchdata()
},[])
  return (
    <>
    <h1>Todo List</h1>
    <form onSubmit={addtodoData}>
    <input type="text" name='todo' value={inputodo} onChange={(e)=>handleInputChange(e)} />
    <button type='submit'>{EditIndex ? "EditData" : "AddData"}</button>  
      </form>
   <ul className='todoo'>{
     todo.map((curr:{id:string,todo:string})=>
        (
         <li key={curr.id} className='todolist'>
    ☞ {curr.todo}
        <button onClick={()=>handleEdit(curr)}>Edit</button>
        <button onClick={()=>deletedata(curr.id)}>Delete</button>
      </li>
      ) )
    }
      </ul> 
    </>
  )
}

export default App
