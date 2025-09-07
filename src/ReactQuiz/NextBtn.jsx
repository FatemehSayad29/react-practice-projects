/* eslint-disable react/prop-types */
export default function NextButton({ dispatch, answer, index, numQuestion }) {
  if (answer === null) return null;
  if (index < numQuestion - 1)
    return (
      <div className="flex items-center justify-center py-3">
        <button
          className="bg-gray-600 text-white  w-32  rounded-2xl p-2 cursor-pointer mt-3 hover:bg-gray-500 hover:outline-1"
          onClick={() => dispatch({ type: "nextQuestion" })}
        >
          Next Question
        </button>
      </div>
    );

  if (index === numQuestion - 1)
    return (
      <div className="flex items-center justify-center py-3">
        <button
          className="bg-gray-600 text-white  w-32  rounded-2xl p-2 cursor-pointer mt-3 hover:bg-gray-500 hover:outline-1"
          onClick={() => dispatch({ type: "finish" })}
        >
          Finish
        </button>
      </div>
    );
}
