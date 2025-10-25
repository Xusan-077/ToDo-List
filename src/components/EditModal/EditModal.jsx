import { useState } from "react";

export default function EditModal({ edit, setModal, toDos, setToDos }) {
  const [newText, setNewText] = useState(edit.text);

  function handleSubmit(evt) {
    evt.preventDefault();

    const newToDo = { id: edit.id, text: newText };

    const map = toDos.map((el) => (el.id === edit.id ? newToDo : el));

    setToDos(map);
    setModal(false);
  }

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center z-50">
      <div className="bg-white p-[20px] rounded-[12px] w-[400px] text-center shadow-lg">
        <div className="flex justify-between items-center mb-[15px]">
          <h2 className="text-[22px] font-semibold">Edit ToDo</h2>
          <span
            onClick={() => setModal(false)}
            className="inline-block text-[20px] cursor-pointer"
          >
            &times;
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="w-full p-[10px] border rounded-[8px] mb-[15px]"
            placeholder="Enter New Text"
          />

          <div className="flex gap-2 justify-end">
            <button
              type="submit"
              className="bg-[#009] cursor-pointer text-white p-[10px_30px] rounded-[8px]"
            > 
              Save
            </button>
            <button
              type="button"
              onClick={() => setModal(false)}
              className="bg-[gray] cursor-pointer text-white p-[10px_30px] rounded-[8px]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
