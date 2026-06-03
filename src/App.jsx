import { useEffect, useState } from "react";
import supabase from './supabase-client.js';
import Header from "./components/Header";
import Footer from "./components/Footer";
import TodoInput from "./TodoInput";
import Todos from "./Todos";
import EditTaskModal from "./components/EditTaskModal.jsx";

function App() {
  const [todos, setTodos] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskBeingEdited, setTaskBeingEdited] = useState(null);

  useEffect(() => {
    async function fetchTodos() {
      const { data, error } = await supabase.from("Todos").select("*");

      if(error) {
        console.log("Error fetching Todos: ", error);
      } else {
        setTodos(data);
      }
    }

    fetchTodos();
  }, []);

  const taskRemaining = todos.filter(todo => !todo.isCompleted).length;

  const EditTask = async (id, newTask) => {
    const { error } = await supabase.from("Todos").update({ task: newTask }).eq("id", id);

    if(error) {
      console.log("Error editing task: ", error);
    } else {
      setTodos(prevTodos => prevTodos.map(todo => 
        todo.id === id? { ...todo, task: newTask } : todo
      ));
    }
 
  }

  return (
    <>
      <div className="bg-card-base w-[90vw] max-w-150 mt-12 mb-8 m-auto  rounded-2xl border border-gray-300 overflow-hidden">
        <Header />
        <TodoInput todos={todos} setTodos={setTodos} />
        <Todos
          todos={todos}
          setTodos={setTodos}
          setIsEditModalOpen={setIsEditModalOpen}
          setTaskBeingEdited={setTaskBeingEdited}
        />
        {isEditModalOpen && (
          <EditTaskModal
            taskBeingEdited={taskBeingEdited}
            setIsEditModalOpen={setIsEditModalOpen}
            EditTask={EditTask}
          />
        )}
        <Footer taskRemaining={taskRemaining}/>
      </div>
    </>
  );
}

export default App;
