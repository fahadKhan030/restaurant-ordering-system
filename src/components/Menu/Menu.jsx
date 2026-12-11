import React, { useContext } from "react";
import { supabase } from "../../lib/Supabase";
import { useEffect, useState } from "react";
// import Add from "../../assets/addIcon.png";
import Category from "../Category/Buttons";
import { CartContext } from "../../Context/CartContext";
import { MenuContext } from "../../Context/MenuContext";

const Menu = () => {
  const { Cart, addToCart } = useContext(CartContext);
  const { menuItems } = useContext(MenuContext);

  return (
    <div className="px-4 py-10 bg-[#F9F6F3]">
      <div className="flex flex-col items-center py-10  justify-around mx-auto ">
        <span className="text-[#FD7C3A] border-1 px-2 py-1 rounded-2xl border-[#FD7C3A] text-[13px] font-semibold">
          Menu
        </span>
        <h1 className="text-xl md:text-5xl lg:text-6xl font-bold text-[#4D0610] py-2">
          PICK YOU CRAVING{" "}
        </h1>
        <p className="text-[#777B7A] pb-5 text-[13px]">
          Every bits hits different. Choose Your Category and feast
        </p>
      </div>

      <Category />

      <article className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2 md:gap-4 py-7">
        {menuItems.map((items) => {
          return (
            <div
              key={items.id}
              className="flex flex-col h-full border border-gray-400 bg-white p-2 rounded-2xl"
            >
              {/* Image container */}
              <div className="w-full h-40 md:h-48 flex items-center justify-center">
                <img
                  src={items.image_url}
                  alt={items.Name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Name, Description and Price */}
              <div className="flex justify-between gap-2 mt-3">
                <div className="min-w-0">
                  <h4 className="text-md font-semibold">{items.Name}</h4>
                </div>

                <span className="text-md text-[#4D0610] font-semibold shrink-0">
                  Rs.{items.price}
                </span>
              </div>

              <span className="text-gray-500 my-2 text-[13px]">
                {items.description}
              </span>

              {/* Add to Cart */}
              <button
                onClick={() => addToCart(items)}
                className="bg-[#4D0610] p-2 rounded-full mt-2 text-md text-white w-full mt-auto mt-3"
              >
                Add to cart
              </button>
            </div>
          );
        })}
      </article>
    </div>
  );
};

export default Menu;
