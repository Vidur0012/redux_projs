import { useState } from "react";
import { addCustomer } from "./customerSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

export function Customer() {
    const [info, setInfo] = useState({
        fullName:"",
        age:0
    });
    const customer = useAppSelector(state=>state.customer);
    const dispatch = useAppDispatch();

    const handleAdd = () => {
        dispatch(addCustomer(info.fullName,info.age));
    };
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = e.target;
        setInfo({
            ...info,
            [name]:value
        });
    }

    return (
        <div>
            Customer: {customer.fullName} {customer.age}
            <br />
            <div>
                <input
                    placeholder="Enter Name"
                    name="fullName"
                    value={info.fullName}
                    onChange={handleChange}
                />
            </div>
            <div>
                <input
                    placeholder="Enter Age"
                    name="age"
                    value={info.age}
                    onChange={handleChange}
                />
            </div>
            <button onClick={handleAdd}>Add</button>
        </div>
    );
}
