import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow-md rounded-2xl mb-6">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-yellow-400">
        Personal Blog
      </h1>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg bg-blue-500 text-white dark:bg-yellow-400 dark:text-gray-900 shadow hover:scale-105 transition"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </header>
  );
}
