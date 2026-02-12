import { useReducer, useContext } from "react"
import Button from "../utility/Button";
import { Phone } from "../main.jsx";

const Hook2 = () =>{

    const phone = useContext(Phone);

    const initialState = 0;

    const reducer = (state, action) =>{
        switch(action.type){
            case "inc":
                return state + 1;
            case "dec":
                return state - 1;
            case "zero":
                return 0;
        }

    }

    const [number, dispatch] = useReducer(reducer, initialState);
    return (
        <>
        <Button name = {"Decrement"} onClick={()=> dispatch({type:"dec"})} />
        <h1 className="text-5xl">Number {number}</h1>
        <Button name = {"Increment"} onClick={()=> dispatch({type:"inc"})}/>
        <Button name = {"Reset"} onClick={()=> dispatch({type:"zero"})}/>
        <p>Phone: {phone}</p>
        </>
    )
}
export default Hook2;