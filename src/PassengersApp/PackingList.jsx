/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState } from "react";
import Item from "./Items";
export default function PackingList({
  items,
  onDeleteItems,
  onToggleItem,
  onClearList,
}) {
  const [sortBy, setSortBy] = useState("input");
  let sortedItems;

  if (sortBy === "input") sortedItems = items;

  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));

  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div className="bg-[#5a3e2b] text-[#ffebb3] h-[25rem] flex flex-col">
      <ul className="justify-center items-center flex pt-5">
        {items.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItems={onDeleteItems}
            onToggleItem={onToggleItem}
          />
        ))}
      </ul>

      <div className="flex-grow"></div>

      <div className="flex justify-center gap-4 pb-4">
        <select
          className="font-mono rounded-2xl w-56 px-2 h-10 text-md bg-[#ffebb3] text-[#5a3e2b]"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        <button
          className="font-mono rounded-2xl w-30 px-2 h-10 text-md bg-[#ffebb3] text-[#5a3e2b] cursor-pointer"
          onClick={onClearList}
        >
          Clear list
        </button>
      </div>
    </div>
  );
}
