import TodoCard from "./components/TodoCard/TodoCard.jsx";

function Todos({ todos, setTodos, setIsEditModalOpen, setTaskBeingEdited }) {
  
  return (
    <>
      <div className="grid grid-cols-1 gap-4 pl-4 pr-4">
        {todos.map(todo => (
          <TodoCard 
            key={ todo.id }
            id={ todo.id }
            task={ todo.task }
            isCompleted={ todo.isCompleted }
            setTodos={ setTodos }
            setIsEditModalOpen={ setIsEditModalOpen }
            setTaskBeingEdited={ setTaskBeingEdited }
          />

        ))}
      </div>
    </>
  )
}

export default Todos