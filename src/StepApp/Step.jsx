import { useState } from "react";

const message = [
  "Learn react Js ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function Steps() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  function handelPrevious() {
    // if (step > 1) setStep(step - 1);
    if (step > 1) setStep((s) => s - 1);
  }

  function handelNext() {
    // if (step < 3) setStep(step + 1);
    if (step < 3) setStep((s) => s + 1);
  }
  return (
    <>
      <div className="flex justify-end px-8">
        <button
          className="text-lg font-semibold text-white cursor-pointer  bg-red-400 w-8 h-8 mt-4 rounded-full items-center justify-center flex"
          onClick={() => setIsOpen((is) => !is)}
        >
          &times;
        </button>
      </div>
      {isOpen && (
        <div className="mt-16 bg-gray-100 rounded-lg p-10 justify-center items-center text-center flex m-96">
          <div>
            <div className="flex gap-36">
              <span
                className={`bg-gray-300 m-0 w-8 h-8 rounded-full items-center flex justify-center ${
                  step >= 1 ? "!bg-blue-500 text-white" : ""
                }`}
              >
                1
              </span>
              <span
                className={`bg-gray-300 m-0 w-8 h-8 rounded-full items-center flex justify-center ${
                  step >= 2 ? "!bg-blue-500 text-white" : ""
                }`}
              >
                2
              </span>
              <span
                className={`bg-gray-300 m-0 w-8 h-8 rounded-full items-center flex justify-center ${
                  step >= 3 ? "!bg-blue-500 text-white" : ""
                }`}
              >
                3
              </span>
            </div>
            <div className="flex justify-center mt-10">
              <p className="text-lg font-semibold">
                Step {step} : {message[step - 1]}
              </p>
            </div>
            <div className="flex justify-between mt-8">
              <button
                className="bg-blue-500 rounded-xl text-white w-24 h-9 font-medium cursor-pointer"
                onClick={handelPrevious}
              >
                Previous
              </button>
              <button
                className="bg-blue-500 rounded-xl text-white w-24 h-9 font-medium cursor-pointer"
                onClick={handelNext}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
