export default function DeleteConfirm({
  toDos,
  actionDelete,
  setdeleteModalConfirm,
  setToDos,
  setactionDelete,
}) {
  function handleDelete(Id) {
    let filtred = toDos.filter((el) => el.id != Id);

    setToDos([...filtred]);
    setdeleteModalConfirm(false);

    setactionDelete({});
  }

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-5 rounded-3 w-[400px] text-center shadow-lg">
        <div className="flex justify-between items-center mb-[15px]">
          <h2 className="text-[22px] font-semibold">Delete</h2>
          <span
            onClick={() => setdeleteModalConfirm(false)}
            className="cursor-pointer text-[30px]"
          >
            &times;
          </span>
        </div>
        <div className="mb-2.5">
          <p className="text-[18px]">
            Are you sure to delete{" "}
            <span className="text-red-500">{actionDelete.text}</span>
          </p>
        </div>

        <div className="flex justify-end items-center gap-2">
          <button
            onClick={() => handleDelete(actionDelete.id)}
            className="p-[5px_15px] cursor-pointer  rounded-xl border text-center  bg-[red] text-white"
          >
            delete
          </button>
          <button
            onClick={() => setdeleteModalConfirm(false)}
            className="p-[5px_15px] cursor-pointer rounded-xl  border text-center  bg-[grey] text-white"
          >
            cancle
          </button>
        </div>
      </div>
    </div>
  );
}
