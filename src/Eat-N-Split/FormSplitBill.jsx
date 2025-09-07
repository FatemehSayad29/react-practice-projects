/* eslint-disable react/prop-types */
import { useState } from "react";
import Button from "./Button";

export default function FormSplitBill({ selectedFriend , onSplitBill}) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }
  return (
    <form
      className="bg-amber-100 rounded-lg p-8 flex flex-col"
      onSubmit={handleSubmit}
    >
      <h2 className="font-bold text-2xl">
        Split A Bill With {selectedFriend.name}
      </h2>
      <div className="grid grid-cols-2 items-center gap-2 mt-4 pb-5">
        <label className="font-mono">💰 Bill value</label>
        <input
          type="text"
          className="bg-white p-1.5 mx-1 rounded-lg w-32 justify-self-end"
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
        />

        <label className="font-mono">🧍‍♀️ Your expense</label>
        <input
          type="text"
          className="bg-white p-1.5 mx-1 rounded-lg w-32 justify-self-end"
          value={paidByUser}
          onChange={(e) =>
            setPaidByUser(
              Number(e.target.value) > bill
                ? paidByUser
                : Number(e.target.value)
            )
          }
        />

        <label className="font-mono">👫 {selectedFriend.name} expense</label>
        <input
          type="text"
          className="bg-gray-200 p-1.5 mx-1 rounded-lg w-32 justify-self-end"
          disabled
          value={paidByFriend}
        />

        <label className="font-mono">🤑 Who is paying the bill</label>
        <select
          className="bg-white p-1.5 mx-1 rounded-lg w-32 justify-self-end"
          value={whoIsPaying}
          onChange={(e) => setWhoIsPaying(e.target.value)}
        >
          <option value="user" className="font-mono">
            You
          </option>
          <option value="friend">{selectedFriend.name}</option>
        </select>
      </div>
      <div className="flex justify-end">
        <Button>Split bill</Button>
      </div>
    </form>
  );
}
