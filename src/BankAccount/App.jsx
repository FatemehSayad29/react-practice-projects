import CreateCustomer from "./customers/CreateCustomer";
import Customer from "./customers/Customer";
import AccountOperations from "./accounts/AccountOperations";
import BalanceDisplay from "./accounts/BalanceDisplay";
import { useSelector } from "react-redux";

export default function App() {
  const fullName = useSelector((state) => state.customer.fullName);
  return (
    <div className="p-5">
      <h1 className="font-bold text-3xl">🏦 The React-Redux Bank ⚛️</h1>
      {fullName === "" ? (
        <CreateCustomer />
      ) : (
        <>
          <Customer />
          <AccountOperations />
          <BalanceDisplay />
        </>
      )}
    </div>
  );
}
