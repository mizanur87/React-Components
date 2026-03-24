import { useState } from "react";

export default function BatsMan() {
  const [runs, setRuns] = useState(0);

  const handleSingles = () => {
    const singleAdd = runs + 1;
    setRuns(singleAdd);
  };
  const handleFours = () => {
    const fourAdd = runs + 4;
    setRuns(fourAdd);
  };
  const handleSix = () => {
    const sixAdd = runs + 6;
    setRuns(sixAdd);
  };

  return (
    <div>
      {runs > 50 && <p>Your score:50</p>}
      <h3>Player: Guptil</h3>
      <h1 className="font-bold text-[50px]">Score: {runs} </h1>
      <div className="flex gap-x-1.5 justify-center">
        <button onClick={handleSingles} className="btn btn-neutral">
          Singles
        </button>
        <button onClick={handleFours} className="btn btn-neutral">
          Four
        </button>
        <button onClick={handleSix} className="btn btn-neutral">
          Six
        </button>
      </div>
    </div>
  );
}
