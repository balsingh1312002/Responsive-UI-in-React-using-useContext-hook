import { useState } from 'react'
import Card from "../src/assets/component/card/card";
import './App.css'
import Context from './context/CountContext';
const App = () => {
   const [count,setCount] = useState(0);
   
  return (
    <>
        <Context.Provider value={{count,setCount}}>
          <h1>Count={count}</h1>
          <div className='app-container'>
              <Card name="BALA" email="bala@123" btnName="btn1" />
              <Card name="MANI" email="mani@123" btnName="btn2" />
              <Card name="KAVI" email="kavi@123" btnName="btn3" />
          </div>
        </Context.Provider>
    </>
   
  )

}
export default App 