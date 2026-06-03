import { useState } from "react";

export default function EditTaskModal({ taskBeingEdited, setIsEditModalOpen, EditTask }) {
  const [inputText, setInputText] = useState(taskBeingEdited.task);

  const closeModal = () => {
    setIsEditModalOpen(false);
  };

  const handleInputChange = (event) => {
    setInputText(event.target.value);
  }

  const handleSaveChanges = () => {
    EditTask(taskBeingEdited.id, inputText);
    setIsEditModalOpen(false);
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-2">
      <div className="bg-white w-full max-w-105 rounded-2xl shadow-xl p-6 relative">

        <button className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 cursor-pointer" onClick={closeModal}>
          ✕
        </button>

        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Edit Task
        </h2>

        <label className="text-xs text-gray-400 font-semibold tracking-wide">
          TASK DESCRIPTION
        </label>

        <input type="text" value={inputText} className="mt-2 w-full border border-gray-200 rounded-lg px-4 py-5 outline-none focus:ring-2 focus:ring-accent font-semibold text-gray-700 bg-gray-50" onChange={handleInputChange}
        />

        <div className="flex justify-end gap-4 mt-6">
          <button className=" cursor-pointer hover:bg-gray-100 px-5 py-2.5 rounded-lg font-medium text-gray-600" onClick={closeModal}>
            Cancel
          </button>

          <button
            className="bg-accent hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium shadow cursor-pointer" onClick={handleSaveChanges}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}