import React from "react";
import { FiUsers, FiMonitor, FiShoppingCart } from "react-icons/fi";

const Sidebar = ({ menu, setMenu }) => {
  const menuItems = [
    { key: "pelanggan", label: "Pelanggan", icon: <FiUsers size={20} /> },
    { key: "playstation", label: "PlayStation", icon: <FiMonitor size={20} /> },
    { key: "transaksi", label: "Transaksi", icon: <FiShoppingCart size={20} /> },
  ];

  return (
    <nav className="w-64 bg-purple-700 text-white flex flex-col min-h-screen shadow-lg">
      <div className="p-6 border-b border-purple-500">
        <h2 className="text-2xl font-bold">AxA Playstation</h2>
      </div>

      <ul className="flex flex-col flex-1 mt-2">
        {menuItems.map((item) => (
          <li key={item.key}>
            <button
              onClick={() => setMenu(item.key)}
              className={`w-full flex items-center gap-3 p-4 text-left rounded-r-lg transition-colors duration-200
                hover:bg-purple-600 focus:outline-none focus:bg-purple-600
                ${menu === item.key ? "bg-purple-900 font-semibold" : ""}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="p-4 border-t border-purple-500 text-sm text-purple-200">
        &copy; AxA Playstation 2025
      </div>
    </nav>
  );
};

export default Sidebar;
