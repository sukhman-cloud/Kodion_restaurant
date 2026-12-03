import { useEffect, useState } from "react";
 
export const useDarkMode = () => {
    const [darkMode, setDarkMode] = useState(false);
 
    useEffect(() => {
        const updateMode = () => {
            setDarkMode(document.documentElement.classList.contains("dark"));
        };
 
        updateMode();
 
        const observer = new MutationObserver(updateMode);
 
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });
 
        return () => observer.disconnect();
    }, []);
 
    return darkMode;
};