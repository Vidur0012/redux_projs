import {combineReducers, legacy_createStore as createStore} from "redux";
import { accountReducer } from "../features/account/accountSlice";
import { customerReducer } from "../features/customer/customerSlice";

const rootReducer = combineReducers({
    account: accountReducer,
    customer: customerReducer
});
// const composeEnhancers = (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;
export const store = createStore(rootReducer,/* preloadedState, */
window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

export default store;
// console.log("st",store.getState());

// store.dispatch({type: "account/deposit",payload:200});

// console.log("st",store.getState());
