"use client";

import { Button } from "./ui/button";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button variant="ghost" onClick={toggleTheme}>
      {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
    </Button>
  );
}
