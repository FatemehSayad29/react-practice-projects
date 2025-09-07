import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deposit, payLoan, requestLoan, withdraw } from "./AccountSlice";

export default function AccountOperations() {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawalAmount, setWithdrawalAmount] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [loanPurpose, setLoanPurpose] = useState("");
  const [currency, setCurrency] = useState("USD");

  const dispatch = useDispatch();
  const {
    loan: currentLoan,
    loanPurpose: currentLoanPurpose,
    balance,
    isLoading,
  } = useSelector((store) => store.account);

  console.log(balance);

  function handleDeposit() {
    if (!depositAmount) return;

    dispatch(deposit(depositAmount, currency));
    setDepositAmount("");
    setCurrency("USD");
  }

  function handleWithdrawal() {
    if (!withdrawalAmount) return;
    dispatch(withdraw(withdrawalAmount));
    setWithdrawalAmount("");
  }

  function handleRequestLoan() {
    if (!loanAmount || !loanPurpose) return;
    dispatch(requestLoan(loanAmount, loanPurpose));
    setLoanAmount("");
    setLoanPurpose("");
  }

  function handlePayLoan() {
    dispatch(payLoan());
  }
  return (
    <div>
      <h2 className="font-bold text-2xl pb-4">Your account operations</h2>
      <div className="bg-gray-100 rounded-lg p-5 gap-y-5 flex flex-col">
        <div>
          <label>Deposit</label>
          <input
            type="number"
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={depositAmount}
            onChange={(e) => setDepositAmount(+e.target.value)}
          />
          <select
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="USD">US Dollar</option>
            <option value="EUR">Euro</option>
            <option value="GBP">British Pound</option>
          </select>
          <button
            className="bg-gray-200 rounded-sm border-1 text-md p-1 px-10"
            onClick={handleDeposit}
            disabled={isLoading}
          >
            {isLoading ? "Converting..." : `Deposit ${depositAmount}`}
          </button>
        </div>

        <div>
          <label>Withdraw</label>
          <input
            type="number"
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={withdrawalAmount}
            onChange={(e) => setWithdrawalAmount(+e.target.value)}
          />
          <button
            className="bg-gray-200 rounded-sm border-1 text-md p-1 px-10"
            onClick={handleWithdrawal}
          >
            Withdraw {withdrawalAmount}
          </button>
        </div>

        <div>
          <label>Request loan</label>
          <input
            type="number"
            placeholder="Loan amount"
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={loanAmount}
            onChange={(e) => setLoanAmount(+e.target.value)}
          />
          <input
            placeholder="Loan purpose"
            className="border-1 rounded-sm bg-white mx-2 p-1"
            value={loanPurpose}
            onChange={(e) => setLoanPurpose(e.target.value)}
          />
          <button
            className="bg-gray-200 rounded-sm border-1 text-md p-1 px-10"
            onClick={handleRequestLoan}
          >
            Request loan
          </button>
        </div>

        <div>
          {currentLoan > 0 && (
            <div>
              <span>
                Pay back ${currentLoan} ({currentLoanPurpose})
              </span>
              <button
                onClick={handlePayLoan}
                className="bg-gray-200 rounded-sm border-1 text-md p-1 px-10 mx-2"
              >
                Pay loan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
