// Theme Switcher Page - project 3

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

export default function ThemeSwitcher() {
    const theme = useSelector(state => state.theme);
    const dispatch = useDispatch();

    return (
        <div className={theme}>
            <h2>{theme.toUpperCase()} MODE</h2>
            <button onClick={() => dispatch(toggleTheme())} style={{ backgroundColor: "green", color: "white" }}>Toggle Theme</button>
        </div>
    );
}
