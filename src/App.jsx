import { useState } from "react";
import Header from './components/Header';
import { Footer } from './components/Footer'
import TodoInput from "./TodoInput";
import Todos from './Todos';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Buy groceries", completed: false },
    { id: 2, task: "Complete all CSC assignments", completed: false },
    { id: 3, task: "Analyse the Crypto market", completed: false },
  ]);

 
  return (
    <>
      <div className="bg-card-base w-[90vw] max-w-150 mt-12 mb-8 m-auto  rounded-2xl border border-gray-300 overflow-hidden">
        <Header />
        <TodoInput todos={ todos } setTodos={ setTodos } />
        <Todos todos={ todos } setTodos={ setTodos } />
        <Footer />

      </div>
    </>
  )
}

export default App
