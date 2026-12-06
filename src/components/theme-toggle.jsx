import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function apply(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function currentTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle({ className }) {
  const [theme, setTheme] = useState(currentTheme);

  // Follow the system theme until the visitor picks one themselves.
  useEffect(() => {
    const query = media();
    const onChange = () => {
      if (localStorage.getItem("theme")) return;
      const next = query.matches ? "dark" : "light";
      apply(next);
      setTheme(next);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    apply(next);
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggle}
      className={cn("overflow-hidden", className)}
    >
      <span key={theme} className="animate-in duration-500 fade-in spin-in-90 zoom-in-50">
        {theme === "dark" ? <Sun /> : <Moon />}
      </span>
    </Button>
  );
}
