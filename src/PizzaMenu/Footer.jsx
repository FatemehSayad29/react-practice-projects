export default function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);
  return (
    <div className="bg-[#F4BB44] pb-5">
      {isOpen ? (
        <h3 className="text-white text-lg flex justify-center py-5">
          we are open until {closeHour}:00 come visit us or order online🌻
        </h3>
      ) : (
        <h3 className="text-white text-lg flex justify-center py-5">
          we are happy to welcome you between {openHour}:00 and {closeHour}:00🌻
        </h3>
      )}
      <div className="flex justify-center items-center">
        {isOpen ? (
          <button className="bg-[#CC7722] text-white flex justify-center items-center rounded-lg px-5 py-1.5">
            Order
          </button>
        ) : (
          <h3 className="text-[#A0522D] text-xl">we are closed</h3>
        )}
      </div>
    </div>
  );
}
