import { Link } from "react-router-dom";

export default function ButtonUrls() {
  return (
    <div className="container-fluid m-16 flex flex-wrap gap-4 gap-y-8">
      <Link
        to="/pizzamenu"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Pizza Menu
      </Link>
      <Link
        to="/stepsapp"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Steps App
      </Link>
      <Link
        to="/passengersapp"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Passengers App
      </Link>
      <Link
        to="/accordionapp"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Accordion App
      </Link>
      <Link
        to="/eatnsplit"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Eat-N-Split App
      </Link>
      <Link
        to="/popcorn"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        PopCorn App
      </Link>
      <Link to="/tabs" className="bg-amber-500 rounded-md text-white px-4 py-2">
        Just Practice
      </Link>
      <Link
        to="/datecounter"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Date Counter
      </Link>
      <Link
        to="/reactquiz"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        React Quiz
      </Link>
      {/* <Link
        to="/homepage"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        World Wise
      </Link> */}
      <Link
        to="/ContextApi"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Context Api Prcatice
      </Link>
      {/* <Link
        to="/atomicblog"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
       Atomic Blog
      </Link> */}
      <Link
        to="/BankAccount"
        className="bg-amber-500 rounded-md text-white px-4 py-2"
      >
        Bank Account With Redux
      </Link>
    </div>
  );
}
