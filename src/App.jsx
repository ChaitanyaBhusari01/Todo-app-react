import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[todos,setTodos] = useState([]);

  const addTodo=(todo)=>{
    setTodos((prevtodos)=>[...prevtodos,
      {...todo,id : Date.now(),status : "pending"}
    ]);
  }

  const updateTodo = (id,newStatus)=>{
    setTodos((prevTodos)=>
      prevTodos.map((todo)=>
        todo.id === id ? {...todo,status : newStatus} : todos
      )
    )
  }

  const removeTodo = (id) =>{
    setTodos((prevTodos)=>
    prevTodos.filter((todo)=>todo.id!==id,)
    )
  };
  return(
    <div>
      <header>
        <h1>Todo App</h1>
        <h2>Manage your tasks Efficiently</h2>
      </header>
      <main>
        <TodoForm onadd = {addTodo}></TodoForm>
        <TodoDisplay
          todos = {todos}
          onupdate = {updateTodo}
          onremove = {removeTodo}
        />
      </main>
    </div>
  )
}

export default App
