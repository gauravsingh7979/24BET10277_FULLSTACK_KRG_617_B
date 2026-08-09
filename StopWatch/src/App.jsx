import { useState, useEffect } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const hour = Math.floor(seconds / 3600);
  const minute = Math.floor((seconds % 3600) / 60);
  const second = seconds % 60;

  return (
    <div>
      <h1>Stopwatch</h1>

      <h2>
        {String(hour).padStart(2, "0")} :
        {String(minute).padStart(2, "0")} :
        {String(second).padStart(2, "0")}
      </h2>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>
      <button onClick={() => {
        setSeconds(0);
        setRunning(false);
      }}>
        Reset
      </button>
    </div>
  );
}

export default App;