import { useState } from "react";
import Header from "./components/Header";
import { Footer } from "./components/Footer";
import TodoInput from "./TodoInput";
import Todos from "./Todos";
import EditTaskModal from "./components/EditTaskModal.jsx";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Complete all CSC assignments", completed: false },
    { id: 2, task: "Play football", completed: false },
  ]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskBeingEdited, setTaskBeingEdited] = useState(null);
  // const [uncompletedTasks, setUncompletedTasks] = useState(0);

  // todos.forEach(todo => {
  //   if(todo.completed) {
  //     setUncompletedTasks(uncompletedTasks + 1)
  //   }
  // })

  const EditTask = (id, newTask) => {
    setTodos(prevTodos => prevTodos.map(todo => 
      todo.id === id? { ...todo, task: newTask } : todo
    ));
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
        <Footer />
      </div>
    </>
  );
}

export default App;
