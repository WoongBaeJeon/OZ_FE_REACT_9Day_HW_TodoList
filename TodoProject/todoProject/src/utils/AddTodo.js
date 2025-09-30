function AddTodo(setTodo, inputRef) {
  const newTodo = {
    id: Number(new Date()),
    content: inputRef.current.value,
  };

  if (newTodo.content.trim() === "") {
    alert("추가할 할 일을 입력해주세요");
  } else {
    setTodo((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  }
  // console.log(inputAddRef.current.value);
  // console.log(newTodo);
}

export default AddTodo;
