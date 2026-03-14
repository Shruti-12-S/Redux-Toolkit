import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increaseby1, increaseby10, decreaseby1, decreaseby10 ,increaseByValue} from '../App/counterSlice/Index'

const Counter = () => {
  const count = useSelector((state) => state.counter)
  const dispatch = useDispatch();
  const [input, setinput] = useState(100)
  return <div>
    <h1>Counter Value = {count}</h1>
    <button onClick={()=>dispatch(increaseby1())}>increaseby1</button>
    <button onClick={()=>dispatch(increaseby10())}>increaseby10</button>
    <button onClick={()=>dispatch(decreaseby1())}>decreaseby1</button>
    <button onClick={()=>dispatch(decreaseby10())}>decreaseby10</button>
    <button onClick={()=>dispatch(increaseByValue(input))}>increaseByValue</button>
  </div>

}

export default Counter