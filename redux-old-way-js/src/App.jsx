import './App.css'
import {Provider} from "react-redux";
import { Account } from './features/account/Account';
import { Customer } from './features/customer/Customer';

function App() {
  const x = 3;
  return (
    <>
      <Account/>
      <Customer/>
    </>
  )
}

export default App
