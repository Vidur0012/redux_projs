import {createStore} from "redux";
import { accountReducer } from "../features/account/accountSlice";

export const store = createStore(accountReducer);

// console.log("st",store.getState());

store.dispatch({type: "account/deposit",payload:200});

// console.log("st",store.getState());
