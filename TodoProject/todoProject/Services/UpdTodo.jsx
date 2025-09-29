import React, { useState } from "react";

function UpdTodo({ setTodo, id }) {
  const [inputValue, setInputValue] = useState("");
  const [active, setActive] = useState(false);

  const updateBtn = () => {
    setActive(!active);
    setTodo((prev) =>
      prev.map((el) => (el.id === id ? { ...el, content: inputValue } : el))
    );
  };

  return (
    <>
      {active && (
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      )}
      <button onClick={updateBtn}>수정</button>
    </>
  );
}

export default UpdTodo;
