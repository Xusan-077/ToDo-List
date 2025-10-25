export default function Input({ setToDo }) {
  function handleChange(evt) {
    setToDo(evt.target.value);
  }
  return (
    <input
      className="p-[10px_0_10px_20px] border rounded-[12px] mb-[10px] border-[grey]"
      onChange={handleChange}
      type="text"
      placeholder="Enter text"
    />
  );
}
