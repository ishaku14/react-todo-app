import { useState } from "react";
import supabase from './supabase-client';

function TodoInput({ setTodos }) {
  const [inputText, setInputText] = useState('');

  function getTask(event) {
    setInputText(event.target.value);
  }

  async function addTask() {
    if(inputText === '') {
      return;
    }

    const newTodoData = {
      task: inputText,
      is_completed: false,
    };

    const { data, error } = await supabase.from("Todos").insert(newTodoData).select().single();

    if(error) {
      console.log("Error adding task: ", error);
    } else {
      setTodos(prevTodos => [...prevTodos, data]);
      setInputText('');
    }
  }

  function handleInputKeydown(event) {
    if(event.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="mb-4 p-4">
      <div className="relative rounded-xl bg-background p-1 border-2 border-gray-200 focus-within:ring-2 focus-within:ring-accent">
        <input
          className="bg-background p-3 placeholder:text-[0.9rem] placeholder:text-gray-400 text-[0.9rem] w-[76%] outline-none"
          placeholder="Whant needs to be done?"
          onChange={ getTask }
          value={ inputText }
          onKeyDown={ handleInputKeydown }
        />

        <button className="text-[12px] text-white bg-accent px-4 py-2 rounded-md absolute bottom-2 right-2 cursor-pointer" onClick={ addTask }>
          + Add Task
        </button>
      </div>
    </div>
  );
}

export default TodoInput