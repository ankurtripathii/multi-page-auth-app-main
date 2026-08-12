import { useState } from "react";

export default function Counter({
  initialValue = 0,
  min = 0,
  max = 10,
}) {
  const [count, setCount] = useState(initialValue);

  const increment = () => {
    setCount((current) =>
      Math.min(current + 1, max)
    );
  };

  const decrement = () => {
    setCount((current) =>
      Math.max(current - 1, min)
    );
  };

  return (
    <div className="counter">
      <h2>Counter: {count}</h2>

      <div className="counter-actions">
        <button
          type="button"
          onClick={decrement}
          disabled={count <= min}
        >
          Decrement
        </button>

        <button
          type="button"
          onClick={increment}
          disabled={count >= max}
        >
          Increment
        </button>
      </div>
    </div>
  );
}