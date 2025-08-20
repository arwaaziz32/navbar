import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div
      className={`h-screen transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      } flex flex-col
        bg-white text-black border-r border-gray shadow-[4px_0_8px_-2px_rgba(0,0,0,0.2)]
        dark:bg-gray-900 dark:text-white dark:border-l dark:border-black dark:shadow-[4px_0_8px_-2px_rgba(0,0,0,0.4)]`}
    >
      {/* Top Section */}
      <div className="flex items-start p-4 relative">
        {isOpen && (
          <div className="w-14 -mt-2">
            {/* Light Mode Logo */}
            <img
              src="/taskflow-blue.png"
              alt="TaskFlow Logo"
              className="block dark:hidden w-full h-auto transition-opacity duration-300"
            />
            {/* Dark Mode Logo */}
            <img
              src="/taskflow-white.png"
              alt="TaskFlow Logo"
              className="hidden dark:block w-full h-auto transition-opacity duration-300"
            />
          </div>
        )}
        {/* Toggle Button */}
        <div
          onClick={toggleSidebar}
          className={`absolute right-4 text-sm underline cursor-pointer hover:opacity-80 transition duration-200 ${
            isOpen ? "mt-4" : ""
          }`}
        >
          {isOpen ? "Close" : <FaBars className="text-xl" />}
        </div>
      </div>

      {/* Navigation Links */}
      <ul className="flex flex-col gap-4 mt-8 px-4">
        <li className="flex items-center gap-4 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded cursor-pointer">
          <FaHome />
          {isOpen && <span>Home</span>}
        </li>
        <li className="flex items-center gap-4 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded cursor-pointer">
          <FaUser />
          {isOpen && <span>Profile</span>}
        </li>
        <li className="flex items-center gap-4 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded cursor-pointer">
          <FaCog />
          {isOpen && <span>Settings</span>}
        </li>
        <li className="flex items-center gap-4 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded cursor-pointer">
          <FaSignOutAlt />
          {isOpen && <span>Logout</span>}
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
