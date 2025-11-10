import { combineReducers, createStore, applyMiddleware } from "redux";
import { accountReducer } from "../features/account/accountSlice";
import { customerReducer } from "../features/customer/customerSlice";
import { thunk } from "redux-thunk";
import { composeWithDevTools } from "@redux-devtools/extension";

const rootReducer = combineReducers({
    account: accountReducer,
    customer: customerReducer
});

export const store = createStore(rootReducer, undefined, composeWithDevTools(applyMiddleware(thunk)));

export type RootType = ReturnType<typeof store.getState>;
export type AppDispatchType = typeof store.dispatch;

export default store;
// console.log("st",store.getState());

// store.dispatch({type: "account/deposit",payload:200});

// console.log("st",store.getState());
