import { useEffect, useRef, useState } from 'react';

import './App.css';

function App() {
  const [counter, setCounter] = useState(0);
  const [isCounting, setIsCounting] = useState(true);

  const intervalRef = useRef<null | number>(null);

  useEffect(() => {
    if (isCounting) {
      startTimer();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isCounting]);

  function startTimer() {
    intervalRef.current = setInterval(() => {
      if (isCounting) {
        setCounter((count) => count + 1);
      }
    }, 1000);
  }

  function toggleRunning() {
    setIsCounting((isCounting) => !isCounting);
  }

  function resetCounter() {
    setIsCounting(false);
    setCounter(0);
  }

  return (
    <div>
      <h1>Timer</h1>

      {/* TODO: Make the seconds update every 1 second */}
      <p className="TimeOutput">
        <span>{counter}</span>
        <br />
        seconds elapsed
      </p>

      {/* TODO: make this button start and stop the timer */}
      <button onClick={toggleRunning}>{isCounting ? 'Stop' : 'Start'}</button>

      {/* TODO: make this button reset the seconds back to 0 */}
      <button onClick={resetCounter}>Reset &amp; Stop</button>
    </div>
  );
}

export default App;
