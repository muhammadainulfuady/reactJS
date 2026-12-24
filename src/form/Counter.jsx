import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  console.info(`Render Counter ${counter}`);

  function handleClick() {
    setCounter(counter + 3);
    // masih 0
    console.log(counter);
  }
  return (
    <div>
      <div>
        <button onClick={handleClick} className="cursor-pointer">
          Increment
        </button>
      </div>
      <h1>Counter : {counter}</h1>
    </div>
  );
}
