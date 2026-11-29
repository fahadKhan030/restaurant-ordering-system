import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";

const DashBoard = () => {
  return (
    <div>
      <header></header>
      <main className="flex">
        <div className="">
          <Sidebar />
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default DashBoard;
