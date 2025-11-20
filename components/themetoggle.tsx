"use client";
import { useEffect, useState } from "react";


export default function ThemeToggle() {
const [theme, setTheme] = useState<string>("light");


useEffect(() => {
const stored = localStorage.getItem("theme") || "light";
setTheme(stored);
document.documentElement.setAttribute("data-bs-theme", stored);
}, []);


const toggle = () => {
const next = theme === "light" ? "dark" : "light";
setTheme(next);
document.documentElement.setAttribute("data-bs-theme", next);
localStorage.setItem("theme", next);
};


return (
<button id="theme-toggle" onClick={toggle} className="ml-3 px-3 py-1 border rounded text-sm">
{theme === "light" ? "🌙" : "☀️"}

</button>
);
}