import Button from "./Button";

/* eslint-disable react/prop-types */

export default function Friend({ friend, onSelection, selectedFriend }) {
    
  const isSelecetd = selectedFriend?.id === friend.id;
  return (
    <li
      className={`flex items-center w-full gap-4 p-2.5 ${
        isSelecetd ? "bg-amber-100 rounded-lg" : ""
      } `}
    >
      <img
        src={friend.image}
        alt={friend.name}
        className="rounded-full w-12 h-12"
      />
      <div className="flex-1">
        <h3 className="font-mono font-bold text-md">{friend.name}</h3>
        {friend.balance < 0 && (
          <p className="text-red-600 font-mono pt-1 text-md">
            You owe {friend.name} {Math.abs(friend.balance)}€
          </p>
        )}
        {friend.balance > 0 && (
          <p className="text-green-600 font-mono pt-1 text-md">
            {friend.name} owes you {Math.abs(friend.balance)}€
          </p>
        )}
        {friend.balance === 0 && (
          <p className="font-mono pt-1"> You and {friend.name} are even</p>
        )}
      </div>
      <Button onClick={() => onSelection(friend)} >{isSelecetd ? "Close" : "Select"}</Button>
    </li>
  );
}
