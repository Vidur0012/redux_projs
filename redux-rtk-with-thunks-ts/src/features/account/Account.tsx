import { useState } from "react";
import { deposit } from "./accountSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

export function Account() {
    const [amount, setAmount] = useState(0);
    const [cur, setCur] = useState("USD");
    const account = useAppSelector(state=>state.account);
    const dispatch = useAppDispatch();

    const handleDeposit = () => {
        dispatch(deposit({amount,cur}));
    };

    return (
        <div>
            <div>
                Account: {account.balance}
            </div>
            <input
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
            />
            <label htmlFor={"sel"}>Currency</label>
            <select id="sel" value={cur}onChange={(e)=>setCur(e.target.value)}>
                <option value={"USD"}>USD</option>
                <option value={"AUD"}>AUD</option>
            </select>
            <button onClick={handleDeposit}>{account.isLoading?"Converting":"Deposit"}</button>
        </div>
    );
}
