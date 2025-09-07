/* eslint-disable react/prop-types */
export default function FinishScreen({
  points,
  maxPossiblePoints,
  highscore,
  dispatch,
}) {
  const percentage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "🙃";
  if (percentage >= 0 && percentage < 50) emoji = "🤨";
  if (percentage === 0) emoji = "🤦‍♂️";

  return (
    <>
      <p className="bg-[#1098ad] py-3 text-white w-sm mx-auto text-center rounded-2xl mt-10">
        <span>{emoji}</span> You scored <strong>{points}</strong> out of
        {maxPossiblePoints} ({Math.ceil(percentage)}%)
      </p>
      <p className="text-white w-sm mx-auto text-center mt-5 text-md">
        (Highscore: {highscore} points)
      </p>
      <div className="flex items-center justify-center py-3">
        <button
          className="bg-gray-600 text-white  w-32  rounded-2xl p-2 cursor-pointer mt-3 hover:bg-gray-500 hover:outline-1"
          onClick={() => dispatch({ type: "restart" })}
        >
          Restart quiz
        </button>
      </div>
    </>
  );
}
