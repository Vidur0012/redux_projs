import { useState } from "react";
import { deposit } from "./accountSlice";
import { useDispatch, useSelector } from "react-redux";

export function Account() {
    const [amount, setAmount] = useState(0);
    const account = useSelector(state=>state.account);
    const dispatch = useDispatch();

    const handleDeposit = () => {
        dispatch(deposit(amount));
    };

    return (
        <div>
            Account: {account.balance}
            <input
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
            />
            <button onClick={handleDeposit}>Deposit</button>
        </div>
    );
}
