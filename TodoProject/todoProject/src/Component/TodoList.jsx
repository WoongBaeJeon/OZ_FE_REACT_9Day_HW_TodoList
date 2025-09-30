import { useRef, useState } from "react";
import AddTodo from "../utils/AddTodo.js";
import DelTodo from "../utils/DelTodo.js";
import UpdTodo from "./UpdTodo.jsx";

function TodoList() {
  const [todo, setTodo] = useState([]);
  const inputAddRef = useRef(null);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      // handleAddTodo();
      AddTodo(setTodo, inputAddRef);
    }
  };

  const handleDeleteTodo = (setTodo, id) => {
    setTodo((prev) => DelTodo(prev, id));
  };

  return (
    <>
      <h1>Todo List</h1>
      <input
        ref={inputAddRef}
        onKeyPress={handleKeyPress}
        aria-label="추가하기 인풋"
      />
      <button onClick={() => AddTodo(setTodo, inputAddRef)}>추가</button>
      <ul>
        {todo.map((todos) => (
          <li key={todos.id}>
            {todos.content}
            <div>
              <UpdTodo setTodo={setTodo} id={todos.id} />
              <button onClick={() => handleDeleteTodo(setTodo, todos.id)}>
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoList;
