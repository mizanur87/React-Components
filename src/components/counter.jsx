import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleCount = () => {
    const newCount = count + 1;
    setCount(newCount);
  };

  return (
    <div className="container mx-auto border-2 border-amber-200 flex flex-col">
      <h3 className="text-center space-x-2">Count:{count} </h3>
      <button
        className="btn text-center
      "
        onClick={handleCount}
      >
        Add
      </button>
    </div>
  );
}
