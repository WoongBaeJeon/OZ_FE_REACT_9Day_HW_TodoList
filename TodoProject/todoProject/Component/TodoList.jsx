import { useRef, useState } from "react";
import AddTodo from "../Services/AddTodo";
import DelTodo from "../Services/DelTodo";
import UpdTodo from "../Services/UpdTodo";

function TodoList() {
  const [todo, setTodo] = useState([]);

  const inputAddRef = useRef(null);

  return (
    <>
      <h1>Todo List</h1>
      <input ref={inputAddRef} />
      <button onClick={() => AddTodo(setTodo, inputAddRef)}>추가</button>
      <ul>
        {todo.map((todo) => (
          <li key={todo.id}>
            {todo.content}
            <div>
              <UpdTodo setTodo={setTodo} id={todo.id} />
              <button onClick={() => DelTodo(setTodo, todo.id)}>삭제</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoList;
