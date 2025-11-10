const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: ""
};
// export const actions = {
//     "account/deposit": (amount:number) => ({
//         type: "account/deposit",
//         payload: amount
//     })
// };
interface IAction {
    type: string;
    payload
}
export function accountReducer(state = initialState, action: IAction): typeof initialState {
    switch (action.type) {
        case "account/deposit":
            return { ...state, balance: state.balance + action.payload };
        case "account/takeLoan": {
            const { amount, purpose } = action.payload;
            return { ...state, balance: state.balance + amount, loan: amount, loanPurpose: purpose };
        }
        default:
            return state;
    }
}

export const deposit = (amount: number) => {
    return { type: "account/deposit", payload: amount };
};

export const takeLoan = (amount: number, purpose: string) => {
    return { type: "customer/addCustomer", payload: { amount, purpose } };
};