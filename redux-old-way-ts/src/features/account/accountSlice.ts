import type { AppDispatchType } from "../../store/store";

const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: "",
    isLoading: false
};
interface IAction {
    payload: any;
    type: string;
}
const fetchDummyCur = async (from: string, to: string, amount: number) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(amount * 1.15), 5000)
    });
    const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
    const data = await res.json();
    const convertedAmount = (amount * data.rates[to]).toFixed(2);
    return Number(convertedAmount);
};

export function accountReducer(state = initialState, action: IAction) {
    switch (action.type) {
        case "account/deposit": {
            return { ...state, balance: state.balance + action.payload, isLoading: false };
        }
        case "account/loading": {
            return { ...state, isLoading: true };
        }
        case "account/takeLoan": {
            const { amount, purpose } = action.payload;
            return { ...state, balance: state.balance + amount, loan: amount, loanPurpose: purpose };
        }
        default:
            return state;
    }
}

export const deposit = (amount: number, currency: string) => {
    if (currency === "USD")
        return { type: "account/deposit", payload: amount };
    return async (dispatch: AppDispatchType) => {
        dispatch({ type: "account/loading", payload: amount });
        const convertedAmount = await fetchDummyCur(currency, "USD", amount);
        dispatch({ type: "account/deposit", payload: convertedAmount });
    }
};

export const takeLoan = (amount: string, purpose: string) => {
    return { type: "account/takeLoan", payload: { amount, purpose } };
};