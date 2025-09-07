import PizzaMenu from "./PizzaMenu/pizzaMenu";
import ButtonUrls from "./buttonUrls";
import Steps from "./StepApp/Step";
import PassengersApp from "./PassengersApp/PassengersApp";
import MainApp from "./AccordionApp/MainApp";
import MainPage from "./Eat-N-Split/MainPage";
import PopCorn from "./PopCornApp/PopCorn";
import Tabs from "./TabsApp/TabsUi";
import DateCounter from "./DateCounter/DateCounter";
import QuizApp from "./ReactQuiz/QuizApp";
import HomePage from "./WorldWiseApp/HomePage";
import Login from "./WorldWiseApp/Login";
import Pricing from "./WorldWiseApp/Pricing";
import Product from "./WorldWiseApp/Product";
import AppLayout from "./WorldWiseApp/AppLayout";
import CityList from "./WorldWiseApp/Components/CityList";
import CountryList from "./WorldWiseApp/Components/CountryList";
import MainContext from "./ContexAPIPractice/MainContex";
import AtomicBlogApp from "./AtomicBlogApp/BlogApp";
import AppAccount from './BankAccount/App'

const routes = [
  { path: "/", element: <ButtonUrls /> },
  { path: "/pizzamenu", element: <PizzaMenu /> },
  { path: "/stepsapp", element: <Steps /> },
  { path: "/passengersapp", element: <PassengersApp /> },
  { path: "/accordionapp", element: <MainApp /> },
  { path: "/eatnsplit", element: <MainPage /> },
  { path: "/popcorn", element: <PopCorn /> },
  { path: "/Tabs", element: <Tabs /> },
  { path: "/datecounter", element: <DateCounter /> },
  { path: "/reactquiz", element: <QuizApp /> },
  { path: "/homepage", element: <HomePage /> },
  { path: "/login", element: <Login /> },
  { path: "/pricing", element: <Pricing /> },
  { path: "/product", element: <Product /> },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      { path: "cities", element: <CityList /> },
      { path: "countries", element: <CountryList /> },
    ],
  },
  { path: "/ContextApi", element: <MainContext /> },
  { path: "/atomicblog", element: <AtomicBlogApp /> },
  {path:'/BankAccount',element:<AppAccount/>}
];

export default routes;
