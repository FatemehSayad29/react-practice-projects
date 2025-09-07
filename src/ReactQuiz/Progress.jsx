/* eslint-disable react/prop-types */
export default function Progress({
    index,
    numQuestions,
    points,
    maxPossiblePoints,
    answer,
  }) {
    return (
      <header className="flex flex-col mx-auto w-md">
        <style>
          {`
            progress {
              width: 100%;
              height: 10px;
              border-radius: 16px;
              overflow: hidden;
            }
            /* تغییر رنگ پس‌زمینه */
            progress::-webkit-progress-bar {
              background-color: white;
              border-radius: 16px;
            }
            /* تغییر رنگ مقدار پر شده */
            progress::-webkit-progress-value {
              background-color:#1098ad ;
              border-radius: 16px;
            }
            /* برای فایرفاکس */
            progress::-moz-progress-bar {
              background-color: white;
              border-radius: 16px;
            }
          `}
        </style>
  
        <progress
          className="w-md mt-4"
          max={numQuestions}
          value={index + Number(answer !== null)}
        />
  
        <div className="flex justify-between pt-2">
          <p className="text-white font-medium items-center text-sm">
            Question <strong>{index + 1}</strong> / {numQuestions}
          </p>
          <p className="text-white font-medium items-center text-sm">
            <strong>{points}</strong> / {maxPossiblePoints}
          </p>
        </div>
      </header>
    );
  }
  