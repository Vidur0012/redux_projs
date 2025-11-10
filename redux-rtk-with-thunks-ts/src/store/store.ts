import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "../features/account/accountSlice";

// old fashioned customer reducer also works as both rtk and classic redux are compatible
import { customerReducer } from "../features/customer/customerSlice";

export const store = configureStore({
    reducer: {
        account: accountReducer,
        customer: customerReducer
    },
});
console.log({store})
export type RootStateType = ReturnType<typeof store.getState>;
export type AppDispatchType = typeof store.dispatch;