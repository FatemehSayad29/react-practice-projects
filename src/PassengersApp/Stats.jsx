/* eslint-disable react/prop-types */
export default function Stats({ items }) {
  if (!items.length) {
    return (
      <p className="justify-center flex items-center bg-[#76c7ad] py-9 font-mono text-[#5a3e2b] font-semibold text-lg">
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );
  }

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer className="bg-[#76c7ad] py-9">
      <em className="justify-center flex items-center ont-mono text-[#5a3e2b] font-semibold text-lg">
        {percentage === 100
          ? "You got everything! Ready to go ✈️"
          : ` 💼 You have ${numItems} items on your list, and you already packed ${numPacked} (${percentage}%)`}
      </em>
    </footer>
  );
}
