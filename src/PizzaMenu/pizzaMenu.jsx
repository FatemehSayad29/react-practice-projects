import Footer from "./Footer";
import MainMenu from "./MainMenu";
import pizzaData from "./datas";

export default function PizzaMenu() {
  return (
    <>
      <div className="bg-[#FFF5EE] h-full">
        <h1 className="text-[#F4BB44] text-3xl flex justify-center pt-8">
          Fast React Pizza
        </h1>
        <div className="flex justify-center pt-10">
          <span className="text-black text-sm border-t-1 border-b-1 py-1.5">
            Our Menu
          </span>
        </div>
        <MainMenu items={pizzaData} />
      </div>
      <Footer />
    </>
  );
}
