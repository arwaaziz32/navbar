import { useContext } from "react";
import { ThemeContext } from "./content/ThemeContext";
import Sidebar from "./components/Sidebar";

const App = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <div className="flex bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-6 relative">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-6 right-6 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </main>
    </div>
  );
};

export default App;
