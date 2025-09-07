import { useReducer } from "react";

const initialState = { count: 0, step: 1 };
function reducer(state, action) {
  switch (action.type) {
    case "dec":
      return { ...state, count: state.count - state.step };
    case "inc":
      return { ...state, count: state.count + state.step };
    case "setCount":
      return { ...state, count: action.payload };
    case "setStep":
      return { ...state, step: action.payload };
    case "reset":
      return initialState;
    default:
      throw new Error("Unknown action");
  }
}
export default function DateCounter() {
  //   const [count, setCount] = useState(0);
  // const [step, setStep] = useState(1);

  const [state, dispatch] = useReducer(reducer, initialState);
  const {step, count} = state;

  // This mutates the date object.
  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  const dec = function () {
    // setCount((count) => count - 1);
    // setCount((count) => count - step);
    dispatch({ type: "dec" });
  };

  const inc = function () {
    // setCount((count) => count + 1);
    // setCount((count) => count + step);
    dispatch({ type: "inc" });
  };

  const defineCount = function (e) {
    // setCount(Number(e.target.value));
    dispatch({ type: "setCount", payload: Number(e.target.value) });
  };

  const defineStep = function (e) {
    // setStep(Number(e.target.value));
    dispatch({ type: "setStep", payload: Number(e.target.value) });
  };

  const reset = function () {
    // setCount(0);
    // setStep(1);
    dispatch({ type: "reset" });
  };

  return (
    <div className="flex justify-center flex-col items-center h-screen bg-blue-100">
      <input type="range" min="0" max="10" value={step} onChange={defineStep} />
      <span className="font-semibold text-blue-950">{step}</span>
      <div>
        <button
          onClick={dec}
          className="rounded-full h-7 w-7 bg-blue-500 text-white text-lg cursor-pointer"
        >
          -
        </button>
        <input
          value={count}
          onChange={defineCount}
          className="border-2 m-2 px-2 !border-blue-400 rounded-md focus:outline-0"
        />
        <button
          onClick={inc}
          className="rounded-full h-7 w-7 bg-blue-500 text-white text-lg cursor-pointer"
        >
          +
        </button>
      </div>

      <p className="font-semibold text-blue-950">{date.toDateString()}</p>

      <div>
        <button
          onClick={reset}
          className="bg-blue-500 rounded-md text-white px-3 py-1 mt-2"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
