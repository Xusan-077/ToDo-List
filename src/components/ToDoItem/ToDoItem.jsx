export default function ToDoItem({
  text,
  index,
  id,
  setModal,
  setEdit,
  setdeleteModalConfirm,
  setactionDelete,
}) {
  function handleEdit() {
    setEdit({ id: id, text: text });
    setModal(true);
  }

  function handleDelete() {
    setactionDelete({ text: text, id: id });
    setdeleteModalConfirm(true);
  }

  return (
    <li className="item">
      <span className="text-[20px] border text-center  p-[5px]">
        {index + 1}
      </span>
      <p className="text-[20px] border text-center  p-[5px]">{text}</p>

      <div className="group">
        <button
          onClick={handleEdit}
          className="p-[10px_30px] cursor-pointer border border-black text-center bg-[#bea200] text-white"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="p-[10px_30px] cursor-pointer border text-center border-black bg-[red] text-white"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
