import TodoCard from "./components/TodoCard/TodoCard.jsx";

function Todos({ todos, setTodos }) {
  
  return (
    <>
      <div className="grid grid-cols-1 gap-2">
        {todos.map(todo => (
          <TodoCard 
            key={ todo.id }
            id={ todo.id}
            task={ todo.task }
            completed={ todo.completed }
            setTodos={ setTodos } 
          />

        ))}
      </div>
    </>
  )
}

export default Todos