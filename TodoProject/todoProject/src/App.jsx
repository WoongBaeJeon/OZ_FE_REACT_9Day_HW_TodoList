import TodoList from "../Component/TodoList";
import NowTime from "../Component/NowTime";
import Advice from "../Component/Advice";
import StopWatch from "../Component/StopWatch";
import "./App.css";

function App() {
  return (
    <>
      <NowTime />
      <StopWatch />
      <Advice />
      <TodoList />
    </>
  );
}

export default App;
