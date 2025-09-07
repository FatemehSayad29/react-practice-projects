/* eslint-disable react/prop-types */
export default function Options({ question, answer, dispatch }) {
  const hasAnswred = answer !== null;

  return (
    <div className="flex flex-col gap-y-3 w-md pt-6">
      {question.options.map((option, index) => (
        <button
          key={option}
          className={`rounded-3xl py-2.5 text-left px-5 cursor-pointer hover:mx-2 transition-all hover:outline-1 
            ${
              hasAnswred
                ? index === question.correctOption
                  ? "bg-[#1098ad] text-white"
                  : "bg-[#ffa94d]"
                : "bg-gray-500"
            }`}
          onClick={() => dispatch({ type: "newAnswer", payload: index })}
          disabled={hasAnswred}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
