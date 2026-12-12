import React from "react";
import { NavLink } from "react-router-dom";
import menu from "../assets/menu.png";
import order from "../assets/order.png";
import { useContext } from "react";
import { MenuContext } from "../Context/MenuContext";
import Close from "../assets/cross.png";

const Sidebar = () => {
  const { toggleMenu, toggleMenuHandler } = useContext(MenuContext);

  return (
    <aside
      className={
        `${toggleMenu ? "fixed flex flex-col items-center  top-0 w-full  left-0" : "hidden"}` +
        ` md:block w-[150px] pt-4 h-screen bg-[#F4E4E1]`
      }
    >
      <div className="flex items-center text-center justify-between w-full px-2">
        <h3 className="text-2xl  font-bold">Navigation</h3>
        <button className="block md:hidden">
          <img
            src={Close}
            alt=""
            className="h-3.5"
            onClick={toggleMenuHandler}
          />
        </button>
      </div>
      <ul className="flex flex-col justify-center gap-4 px-2 pt-5 w-full ">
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
