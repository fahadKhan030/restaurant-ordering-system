import React from "react";
import humberger from "../../assets/humburger.png";

const Menutogggle = () => {
  return (
    <div className="block md:hidden">
      <img src={humberger} alt="" />
    </div>
  );
};

export default Menutogggle;
