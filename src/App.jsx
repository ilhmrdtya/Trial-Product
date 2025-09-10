import React, { useState } from "react";
import Sidebar from "./components/sidebar";
import Pelanggan from "./components/pelanggan";  
import Playstation from "./components/playstation";
import Transaksi from "./components/transaksi";

const App = () => {
  const [menu, setMenu] = useState("playstation");

  const renderContent = () => {
    switch (menu) {
      case "pelanggan":
        return <Pelanggan />;
      case "playstation":
        return <Playstation />;
      case "transaksi":
        return <Transaksi />;
      default:
        return <Pelanggan />;
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar menu={menu} setMenu={setMenu} />
      <div className="flex-1 p-6 bg-gray-100">{renderContent()}</div>
    </div>
  );
};

export default App;
