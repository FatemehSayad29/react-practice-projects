/* eslint-disable no-unused-vars */
// import { applyMiddleware, combineReducers, createStore } from "redux";
import accountReducer from "./accounts/AccountSlice";
import customerReducer from "./customers/CustomerSlice";
// import { thunk } from "redux-thunk";
// import { composeWithDevTools } from "redux-devtools-extension";
import { configureStore } from "@reduxjs/toolkit";

// const rootReducer = combineReducers({
//   account: accountReducer,
//   customer: customerReducer,
// });
// const store = createStore(
//   rootReducer,
//   composeWithDevTools(applyMiddleware(thunk))
// );

const store = configureStore({
  reducer: { account: accountReducer, customer: customerReducer },
});
export default store;
