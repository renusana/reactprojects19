// Theme Slice features page project 3

import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
    name: "theme",
    initialState: "light",
    reducers: {
        toggleTheme: (state) => (state === "light" ? "dark" : "light"),
    },
});

// actions
export const { toggleTheme } = themeSlice.actions;

// reducer
export default themeSlice.reducer;
