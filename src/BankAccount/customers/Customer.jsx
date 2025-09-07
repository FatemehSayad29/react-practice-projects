import { useSelector } from "react-redux";

function Customer() {
  const customer = useSelector((state) => state.customer.fullName);
  return <h2 className="py-4 font-bold text-2xl">👋 Welcome, {customer} </h2>;
}

export default Customer;
