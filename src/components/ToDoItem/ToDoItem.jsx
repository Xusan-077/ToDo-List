export default function ToDoItem({
  text,
  index,
  toDos,
  setToDos,
  id,
  setModal,
  setEdit,
}) {
  function handleDelete(Id) {
    let filtred = toDos.filter((el) => el.id != Id);

    setToDos([...filtred]);
  }

  function handleEdit() {
    setEdit({ id: id, text: text });
    setModal(true);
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
          className="p-[10px_30px] cursor-pointer border border-[#000] text-center bg-[#bea200] text-[#fff]"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(id)}
          className="p-[10px_30px] cursor-pointer border text-center border-[#000] bg-[red] text-[#fff]"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
