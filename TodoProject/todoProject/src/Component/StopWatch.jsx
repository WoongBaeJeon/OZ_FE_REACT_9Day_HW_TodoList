import { useEffect, useRef, useState } from "react";

const formatTime = (seconds) => {
  const hour = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const min = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const sec = String(Math.floor(seconds % 60)).padStart(2, "0");
  const timeString = `${hour} : ${min} : ${sec}`;
  return timeString;
};

function StopWatch() {
  const [time, setTime] = useState(0);
  const [isOn, setIsOn] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isOn) {
      const timerId = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 500);
      timerRef.current = timerId;
    } else {
      clearInterval(timerRef.current);
    }
    return () => {
      clearInterval(timerRef.current);
    };
  }, [isOn]);

  function timerReset() {
    setTime(0);
    setIsOn(false);
  }

  return (
    <div className="clock">
      {formatTime(time)}
      <button onClick={() => setIsOn((prev) => !prev)}>
        {isOn ? "끄기" : "켜기"}
      </button>
      <button onClick={timerReset}>리셋</button>
    </div>
  );
}

export default StopWatch;
