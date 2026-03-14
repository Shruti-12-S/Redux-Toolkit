import { createSlice } from "@reduxjs/toolkit";

//const [counter, setcounter] = useState(10)
//const increaseby1 = ()=>setcounter(counter+1);
//const increaseby10 = ()=>setcounter(counter+10);
//const decreaseby1 = ()=>setcounter(counter-1);
//const decreaseby10 = ()=>setcounter(counter-10);

export const counterSlice = createSlice({
    name: 'counter',
    initialState: 100,
    reducers: {
        increaseby1: (state) => state + 1,
        increaseby10: (state) => state + 10,
        decreaseby1: (state) => state - 1,
        decreaseby10: (state) => state - 10,
        increaseByValue: (state, action) => state += action.payload
    }
})

export const { increaseby1, increaseby10, decreaseby1, decreaseby10, increaseByValue } = counterSlice.actions;

export default counterSlice.reducer;