import { useEffect, useState } from "react";

function NowTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <>
      <div className="clock">현재 시각 : {time.toLocaleTimeString()}</div>
    </>
  );
}

export default NowTime;
