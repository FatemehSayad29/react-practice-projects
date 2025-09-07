import Options from "./Options";

/* eslint-disable react/prop-types */
export default function Questions({ question , answer ,dispatch}) {

  return (
    <div className="flex justify-center flex-col items-center">
      <h4 className="text-white font-semibold pt-8 items-center text-xl">{question.question}</h4>
      <Options question={question} answer={answer} dispatch={dispatch}/>
    </div>
  );
}
