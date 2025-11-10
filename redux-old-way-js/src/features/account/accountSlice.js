const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: ""
};

export function accountReducer(state = initialState, action) {
    switch (action.type) {
        case "account/deposit":
            return { ...state, balance: state.balance + action.payload };
        case "account/takeLoan": {
            const { amount, purpose } = action.payload;
            return { ...state, balance: state.balance + amount, loan: amount, loanPurpose: purpose };
        }
        // // test what if two reducer have same action: both will be fired
        // case "customer/addCustomer": 
        //     return {...state, balance:200}
        default:
            return state;
    }
}

export const deposit = (amount) => {
    return { type: "account/deposit", payload: amount };
};

export const takeLoan = (amount, purpose) => {
    return { type: "account/takeLoan", payload: { amount, purpose } };
};