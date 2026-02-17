import { useState } from "react";
import { SiTruenas } from "react-icons/si";

function TodoInput({ todos, setTodos }) {
  const [inputText, setInputText] = useState('');

  function getTask(event) {
    setInputText(event.target.value);
  }

  function addTask() {
    if(inputText === " ") {
      return;
    }

    setTodos([
      ...todos,
      { id: crypto.randomUUID(), task: inputText, completed: false }
    ])

    setInputText('')
  }

  return (
    <>
      <div className="mb-9">
        <div className="relative">
          <input
            className="bg-background border border-gray-200 rounded-xl p-3 placeholder:text-[0.9rem] placeholder:text-gray-400 w-full text-[0.9rem] focus:outline-2 focus:outline-accent"
            placeholder="Whant needs to be done?"
            onChange={ getTask }
            value={ inputText }
          />

          <button className="text-[12px] text-white bg-accent px-4 py-2 rounded-md absolute bottom-1.5 right-1.5 cursor-pointer" onClick={ addTask }>
            + Add Task
          </button>
        </div>
      </div>
    </>
  );
}

export default TodoInput