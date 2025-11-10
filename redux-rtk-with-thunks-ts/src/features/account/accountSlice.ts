import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatchType } from "../../store/store";

// interface AccountState {
//     balance: number;
//     loan: number;
//     loanPurpose: string;
//     isLoading: boolean;
// }
const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: "",
    isLoading: false
};

const accountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {
        // // uncomment if want to use old way
        // deposit:(state, action) => {
        //     console.log({state,action})
        //     state.balance += action.payload;
        //     state.isLoading = false;
        // },
        loading(state) {
            state.isLoading = true;
        },
        takeLoan: {
            prepare(amount: number, loanPurpose: string) {
                return { payload: { amount, loanPurpose } }
            },
            reducer(state, action: PayloadAction<{ amount: number, loanPurpose: string }>) {
                if (state.loan > 0) return;
                const { amount, loanPurpose } = action.payload;
                state.balance += amount;
                state.loan = amount;
                state.loanPurpose = loanPurpose;
            }
        }
    },
    // modern way for adding async logic using thunk
    extraReducers: (builder)=>{
        builder.addCase(
            deposit.pending,
            (state)=>{state.isLoading = true;}
        )
        .addCase(
            deposit.fulfilled,
            (state,action)=>{
                state.isLoading = false;
                state.balance += action.payload;
            }
        )
    }
});


console.log({ accountSlice });

export default accountSlice.reducer;
export const { takeLoan, loading } = accountSlice.actions

const fetchDummyCur = async (from: string, to: string, amount: number):Promise<number> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(amount * 1.15), 5000)
    });
    const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
    const data = await res.json();
    const convertedAmount = (amount * data.rates[to]).toFixed(2);
    return Number(convertedAmount);
};

// modern way of creating thunk
export const deposit = createAsyncThunk(
    "account/deposit",
    async ({amount,cur}:{ cur: string; amount: number },thunkAPI) => {
        const amnt = await fetchDummyCur(cur,"USD",amount);
        return amnt;
    }
);

// // same old way thunk works with RTK also, no need to bind thunk middleware as comes in built
// export const deposit = (amount: number, currency: string) => {
//     if (currency === "USD")
//         return { type: "account/deposit", payload: amount };
//     return async (dispatch: AppDispatchType) => {
//         dispatch({ type: "account/loading", payload: amount });
//         const convertedAmount = await fetchDummyCur(currency, "USD", amount);
//         dispatch({ type: "account/deposit", payload: convertedAmount });
//     }
// };

// export function accountReducer(state = initialState, action: IAction) {
//     switch (action.type) {
//         case "account/deposit": {
//             return { ...state, balance: state.balance + action.payload, isLoading: false };
//         }
//         case "account/loading": {
//             return { ...state, isLoading: true };
//         }
//         case "account/takeLoan": {
//             const { amount, purpose } = action.payload;
//             return { ...state, balance: state.balance + amount, loan: amount, loanPurpose: purpose };
//         }
//         default:
//             return state;
//     }
// }



// export const takeLoan = (amount: string, purpose: string) => {
//     return { type: "account/takeLoan", payload: { amount, purpose } };
// };