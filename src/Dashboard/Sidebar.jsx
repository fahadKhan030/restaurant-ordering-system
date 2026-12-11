import React from "react";
import { NavLink } from "react-router-dom";
import menu from "../assets/menu.png";
import order from "../assets/order.png";

const Sidebar = () => {
  return (
    <aside className=" hidden md:block w-[150px] pt-4 h-screen bg-[#F4E4E1] ">
      <h3 className="text-2xl px-2 font-bold mb-4">Navigation</h3>
      <ul className="flex flex-col gap-4 px-2 pt-5 ">
        <li>
          <NavLink
            to="menu"
            className="flex items-center gap-3 bg-[#ffff] text-black rounded-sm p-1   hover:cursor-pointer"
          >
            <img src={menu} alt="Menu" className="w-5 h-5" />
            <h5 className="text-md font-medium">Menu</h5>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="orders"
            className="flex items-center gap-3 bg-[#ffff] text-black rounded-sm p-1  hover:cursor-pointer"
          >
            <img src={order} alt="Orders" className="w-6 h-6" />
            <h5 className="text-md font-medium">Orders</h5>
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
