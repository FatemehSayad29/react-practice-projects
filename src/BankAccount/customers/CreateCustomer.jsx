import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCustomer } from "./CustomerSlice";

export default function Customer() {
  const [fullName, setFullName] = useState("");
  const [nationalId, setNationalId] = useState("");

  const dispatch = useDispatch();

  function handleClick() {
    if (!fullName || !nationalId) return;
    dispatch(createCustomer(fullName, nationalId));
  }

  return (
    <div>
      <h2 className="py-4 font-bold text-2xl">Create new customer</h2>
      <div className="bg-gray-100 rounded-lg p-5 gap-y-5 flex flex-col">
        <div>
          <label className="text-md">Customer full name</label>
          <input
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div>
          <label className="text-md">National ID</label>
          <input
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={nationalId}
            onChange={(e) => setNationalId(e.target.value)}
          />
        </div>
        <button
          className="bg-gray-200 rounded-sm border-1 text-md p-1 w-42"
          onClick={handleClick}
        >
          Create new customer
        </button>
      </div>
    </div>
  );
}
