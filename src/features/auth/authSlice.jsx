// authSlice features page - project 4

import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: { isLoggedIn: false },
    reducers: {
        login: (state) => { state.isLoggedIn = true; },
        logout: (state) => { state.isLoggedIn = false; },
    },
});

// actions
export const { login, logout } = authSlice.actions;

// reducer
export default authSlice.reducer;
