import React, { useEffect, useState } from "react";
import "../../css/ThemeToggle.css";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("jksons-dashboard-theme");
        const dark =
            savedTheme !== null
                ? savedTheme === "dark"
                : document.documentElement.classList.contains("dark");

        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
    }, []);

    const handleChange = (event) => {
        const dark = event.target.checked;

        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
        localStorage.setItem(
            "jksons-dashboard-theme",
            dark ? "dark" : "light"
        );
    };

    return (
        <label
            className={`theme-switch ${isDark ? "is-dark" : ""}`}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
            <input
                type="checkbox"
                checked={isDark}
                onChange={handleChange}
                aria-label="Toggle dark mode"
            />

            <span className="switch-track">
                <span className="switch-sun-moon">
                    <svg className="switch-moon-dot dot-one" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="switch-moon-dot dot-two" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="switch-moon-dot dot-three" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>

                    <svg className="switch-sun-ray ray-one" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="switch-sun-ray ray-two" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="switch-sun-ray ray-three" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                </span>

                <span className="switch-clouds day-clouds">
                    <svg className="cloud cloud-one" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="cloud cloud-two" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="cloud cloud-three" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                </span>

                <span className="switch-clouds night-clouds">
                    <svg className="cloud cloud-four" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="cloud cloud-five" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                    <svg className="cloud cloud-six" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="50" />
                    </svg>
                </span>

                <span className="switch-stars">
                    {[1, 2, 3, 4].map((star) => (
                        <svg
                            key={star}
                            className={`switch-star star-${star}`}
                            viewBox="0 0 20 20"
                        >
                            <path d="M10 0 C10 8 12 10 20 10 C12 10 10 12 10 20 C10 12 8 10 0 10 C8 10 10 8 10 0Z" />
                        </svg>
                    ))}
                </span>
            </span>
        </label>
    );
}
