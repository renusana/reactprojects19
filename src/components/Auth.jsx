// Authentication Components - project 4

import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../features/auth/authSlice";

export default function Auth() {
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>{isLoggedIn ? "Logged In" : "Logged Out"}</h2>
            <button onClick={() => dispatch(isLoggedIn ? logout() : login())} style={{ backgroundColor: "orange", color: "white" }}>
                {isLoggedIn ? "Logout" : "Login"}
            </button>
        </div>
    );
}
