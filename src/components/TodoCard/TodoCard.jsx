import ActionButton from "./TodoActionButton";
import supabase from "../../supabase-client";
import { AiOutlineEdit } from "react-icons/ai";
import { FiTrash } from "react-icons/fi";

function TodoCard({ task, id, isCompleted, setTodos, setIsEditModalOpen, setTaskBeingEdited }) {
  
  async function toggleCompleted() {
    const { error } = await supabase.from("Todos").update({ is_completed: !isCompleted }).eq("id", id);

    if(error) {
      console.log("Error Toggling task: ", error);
    } else {
      setTodos(prevTodos => prevTodos.map(todo => todo.id === id? 
      { ...todo, isCompleted: !isCompleted } : todo))
    }
  }

  async function handleDelete() {
    const { error } = await supabase.from("Todos").delete().eq("id", id);

    if(error) {
      console.log("Error deleting task: ", error);
    } else {
      setTodos((prevTodos) => prevTodos.filter(todo => todo.id !== id));
    }
  }

  function handleEdit() {
    setIsEditModalOpen(true);
    setTaskBeingEdited({ task, id});
  }

  return (
    <div className="flex items-center group gap-3 bg-background border border-gray-200 px-4 py-8 rounded-xl hover:bg-card-base hover:border-accent transition-border duration-300 transition-colors">
      <label className="cursor-pointer select-none">
        <input type="checkbox" className="peer hidden" checked={ isCompleted } onChange={ toggleCompleted } />
        <span className="w-5 h-5 border border-gray-300 rounded-full flex items-center justify-center peer-checked:bg-accent peer-checked:border-accent transition-colors duration-200">
          <svg
            className="hidden w-3 h-3 text-white peer-checked:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </label>

      <div className="flex justify-between gap-1 items-center w-full">
        <div className="text-[1rem] text-gray-700 font-medium">
          <p className={ isCompleted? "line-through text-gray-400": undefined }>{ task }</p>
        </div>

        <div className="text-gray-500 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <ActionButton 
            icon={ <AiOutlineEdit className="cursor-pointer text-[16px] group-hover/action:text-green-900" /> }
            onClick={ handleEdit }
            variant={ "edit" }
          />

          <ActionButton 
            icon={<FiTrash className="cursor-pointer text-[16px] group-hover/action:text-red-600"/>}
            onClick={ handleDelete }
            variant={ "delete" }
          />
        </div>
      </div>
    </div>
  );
}

export default TodoCard;