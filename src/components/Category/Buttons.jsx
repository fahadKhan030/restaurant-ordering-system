import React from "react";
import { useContext } from "react";
import { MenuContext } from "../../Context/MenuContext";

const Buttons = () => {
  const { HandleFilters, category, searchQuery } = useContext(MenuContext);

  const buttons = [
    {
      id: 1,
      Category: "all",
    },
    {
      id: 2,
      Category: "Burger",
    },
    {
      id: 3,
      Category: "pizza",
    },
    {
      id: 4,
      Category: "Shawarma",
    },
    {
      id: 5,
      Category: "Cold Drink",
    },
    {
      id: 6,
      Category: "Chicken",
    },
  ];

  return (
    <div className="flex justify-center flex-wrap gap-2">
      {buttons.map((button) => (
        <button
          key={button.id}
          onClick={() => HandleFilters(searchQuery, button.Category)}
          className="bg-[#F0E7C7] text-black text-sm py-1.5 px-4 rounded-full hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {button.Category}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
