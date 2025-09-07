/* eslint-disable react/prop-types */
export default function Item({ item, onDeleteItems, onToggleItem }) {
  return (
    <li className="flex items-center justify-center px-8">
      <input
        type="checkbox"
        value={item.packed}
        className="w-5 h-5 accent-amber-600"
        onChange={() => onToggleItem(item.id)}
      />
      <span className={`px-1.5 ${item.packed ? "line-through" : ""}`}>
        <span> {item.quantity}</span>
        <span> {item.description}</span>
      </span>
      <button onClick={() => onDeleteItems(item.id)} className="cursor-pointer">
        ❌
      </button>
    </li>
  );
}
