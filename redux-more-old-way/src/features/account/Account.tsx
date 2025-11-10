import { useState } from "react";
import { deposit } from "./accountSlice";
// import { AppContext } from "../../AppContext";
import {connect} from "react-redux";

function Account({balance, deposit}) {
    const [amount, setAmount] = useState<number>(0);
    // const { store } = useContext(AppContext);
    // console.log({store})
    const handleDeposit = () => {
        console.log({amount})
        // store.dispatch(deposit(amount));
        deposit(amount);
        // console.log(store.getState())
    };
    // store.subscribe(() => {
    //     console.log('State changed:', store.getState());
    // });
    return (
        <div>
            Account: {balance}
            <input
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
            />
            <button onClick={handleDeposit}>Deposit</button>
        </div>
    );
}
type st = {balance:number}
export default connect(
    (state:st)=>({balance: state.balance}),
    (dispatch)=>({deposit:(amount)=>dispatch(deposit(amount))})
)(Account)