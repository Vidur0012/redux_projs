const initialState = {
    fullName: "",
    age: 0,
};

export const customerReducer = (state = initialState, action) => {
    if (action.type === "customer/addCustomer") {
        const { fullName, age } = action.payload;
        return { ...state, fullName, age }
    }
    return state;
};

export function addCustomer(fullName: string, age: number) {
    return { type: "customer/addCustomer", payload: { fullName, age } };
};