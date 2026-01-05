// Counter components - project 1

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../features/counter/counterSlice";

export default function Counter() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={() => dispatch(increment())} style={{ backgroundColor: "green", color: "white" }}>+</button>{" "}
            <button onClick={() => dispatch(decrement())} style={{ backgroundColor: "red", color: "white" }}>-</button>{" "}
            <button onClick={() => dispatch(reset())} style={{ backgroundColor: "gray", color: "white" }}>Reset</button>
        </div>
    );
}
