/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
export default function StartScreen({ numQuestions, dispatch }) {
  return (
    <div className="flex flex-col justify-center items-center py-9">
      <div className="leading-14">
        <h1 className="text-white font-bold text-2xl">
          Welcome to the React Quiz!
        </h1>
        <p className="text-white font-bold text-md">
          {numQuestions} questions to test your React mastery
        </p>
      </div>
      <button
        className="bg-gray-600 text-white  w-28 rounded-2xl p-2 cursor-pointer mt-3 hover:bg-gray-500 hover:outline-1"
        onClick={() => dispatch({ type: "start" })}
      >
        Let's Start
      </button>
    </div>
  );
}
