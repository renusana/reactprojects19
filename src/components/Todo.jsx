// To do components- project 2

import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "../features/todo/todoSlice";
import { useState } from "react";

export default function Todo() {
    const [text, setText] = useState("");
    const todos = useSelector(state => state.todo);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>To do List</h2>
            <input value={text} onChange={e => setText(e.target.value)} />{" "}
            <button onClick={() => { dispatch(addTodo(text)); setText(""); }} style={{ backgroundColor: "gold", color: "black" }}>
                Add
            </button>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        <span
                            onClick={() => dispatch(toggleTodo(todo.id))}
                            style={{ textDecoration: todo.completed ? "line-through" : "" }}
                        >
                            {todo.text}
                        </span>
                        <button onClick={() => dispatch(deleteTodo(todo.id))}>X</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
