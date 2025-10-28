import { useEffect, useState } from "react";
import "./App.css";
import ToDoItem from "./components/ToDoItem/ToDoItem";
import EditModal from "./components/EditModal/EditModal";
import Form from "./components/Form/Form";
import DeleteConfirm from "./components/DeleteConfirm/DeleteConfirm";

function App() {
  const [toDos, setToDos] = useState(
    JSON.parse(localStorage.getItem("ToDos")) || []
  );
  const [toDo, setToDo] = useState("");
  const [modal, setModal] = useState(false);
  const [deleteModalConfirm, setdeleteModalConfirm] = useState(false);
  const [edit, setEdit] = useState({});

  const [actionDelete, setactionDelete] = useState();

  useEffect(() => {
    localStorage.setItem("ToDos", JSON.stringify(toDos));
  }, [toDos]);

  return (
    <div className="">
      <div className="container">
        {modal && (
          <EditModal
            toDo={toDo}
            setToDos={setToDos}
            toDos={toDos}
            setModal={setModal}
            edit={edit}
          />
        )}

        {deleteModalConfirm && (
          <DeleteConfirm
            actionDelete={actionDelete}
            setToDos={setToDos}
            toDos={toDos}
            setactionDelete={setactionDelete}
            setdeleteModalConfirm={setdeleteModalConfirm}
          />
        )}

        <div className="flex flex-col items-center mb-[30px]">
          <h1 className="text-[30px] mb-2.5">To Do List</h1>
          <Form
            setToDos={setToDos}
            setToDo={setToDo}
            toDos={toDos}
            toDo={toDo}
          />
        </div>

        <div className="w-[600px]">
          <div className="list-top">
            <span className="border text-center  p-[5px] inline-block">Id</span>
            <span className="border text-center  p-[5px] inline-block">
              Title
            </span>
            <span className="border text-center  p-[5px] inline-block">
              Change
            </span>
          </div>

          <ul className={`${toDos.length === 0 ? "bg-[#ccc]" : ""}`}>
            {toDos.length === 0 ? (
              <p className="text-center text-[30px] text-[red] p-[10px_0]">
                No ToDos yet
              </p>
            ) : (
              toDos.map((el, index) => (
                <ToDoItem
                  setactionDelete={setactionDelete}
                  setdeleteModalConfirm={setdeleteModalConfirm}
                  key={el.id}
                  edit={edit}
                  setModal={setModal}
                  setEdit={setEdit}
                  setToDos={setToDos}
                  toDos={toDos}
                  index={index}
                  {...el}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
