import { useState } from "react";

const Counter = ({ max = 10 }) => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount((c) => c + 1)} disabled={count >= max}>
        Increment
      </button>
      <button onClick={() => setCount((c) => c - 1)} disabled={count <= 0}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;