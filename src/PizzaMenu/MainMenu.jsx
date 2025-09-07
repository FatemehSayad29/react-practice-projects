/* eslint-disable react/prop-types */
export default function MainMenu({ items }) {
  return (
    <div className="container flex justify-center">
      <div className="grid grid-cols-2 gap-x-28 mt-12">
        {items.map((item, index) => (
          <div
            key={index}
            className={`col-span-1 flex gap-5 space-y-8 ${
              item.soldOut ? "text-gray-500" : ""
            }`}
          >
            <img
              src={item.photoName}
              alt={item.name}
              className={`w-30 h-30 object-cover rounded-lg ${
                item.soldOut ? "filter grayscale" : ""
              }`}
            />
            <div className="leading-9">
              <h1 className="text-2xl">{item.name}</h1>
              <p>{item.ingredients}</p>
              <p>{item.soldOut ? "Sold Out" : `${item.price}`}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
