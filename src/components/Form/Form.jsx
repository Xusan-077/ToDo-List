import Button from "../Button/Button";
import Input from "../Input/Input";

export default function Form({ setToDos, setToDo, toDos, toDo }) {
  function handleSubmit(evt) {
    evt.preventDefault();

    const newToDo = {
      id: Date.now(),
      text: toDo,
    };

    if (newToDo.text !== "") {
      setToDos([...toDos, newToDo]);
      setToDo(() => "");
    }

    evt.target.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col w-[300px] justify-center"
    >
      <Input setToDo={setToDo} />
      <Button />
    </form>
  );
}
