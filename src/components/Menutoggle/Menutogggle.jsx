import React from "react";
import humberger from "../../assets/humburger.png";
import { useContext } from "react";
import { MenuContext } from "../../Context/MenuContext";

const Menutogggle = () => {
  const { toggleMenuHandler } = useContext(MenuContext);

  return (
    <div onClick={toggleMenuHandler} className="block md:hidden">
      <img src={humberger} alt="" />
    </div>
  );
};

export default Menutogggle;
