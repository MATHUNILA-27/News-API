import React, {useEffect, useState} from 'react'

function TimerApp() {
  const [seconds,setSeconds]=useState(0);
  const [running,setRunning]=useState(false);

  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div>
        <h2>Timer Application</h2>
        <p>{seconds} Seconds</p>
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Stop</button>
        <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  )
}

export default TimerApp