function DelTodo(todos, id) {
  return todos.filter((el) => el.id !== id);
}
// setTodo((prev) => prev.filter((el) => el.id !== id));

export default DelTodo;
