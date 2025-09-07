/* eslint-disable react/prop-types */
import { useState } from "react";

export default function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = { description, quantity, packed: false, id: Date.now() };

    onAddItems(newItem);

    setDescription("");
    setQuantity(1);
  }

  return (
    <form
      className="add-form flex bg-[#e5771f]  gap-5 justify-center py-8 items-center"
      onSubmit={handleSubmit}
    >
      <h3 className="font-mono text-[#5a3e2b] font-semibold text-lg">
        What do you need for your 😍 trip?
      </h3>
      <select
        className="font-mono rounded-2xl w-20 px-2 h-10 text-md bg-[#ffebb3] text-[#5a3e2b]"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        className="font-mono bg-[#ffebb3] text-[#5a3e2b] rounded-2xl w-64 px-2 h-10"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="cursor-pointer font-mono  rounded-xl w-20 h-8 text-md bg-[#76c7ad] text-[#5a3e2b]">
        ADD
      </button>
    </form>
  );
}
