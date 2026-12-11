import React, { useContext, useState } from "react";
import { CartContext } from "../../Context/CartContext";
import Romove from "../../assets/Remove.png";
import CheckOutForm from "./CheckOutForm";
import { NavLink } from "react-router";
import emptycart from "../../assets/emptycart.png";

const Cart = () => {
  const [toggleCheckOutFrom, setToggleCheckOutFrom] = useState();
  const {
    Cart,
    removeItem,
    IncreaseQuantity,
    decreaseQuantity,
    togglecart,
    togglec,
    calculateTotalPrice,
  } = useContext(CartContext);

  const togglfrom = () => {
    setToggleCheckOutFrom((prevtoggleCheckOutFrom) => !toggleCheckOutFrom);
    console.log(toggleCheckOutFrom);
  };

  return (
    <div
      className={`fixed flex flex-col items-center justify-between overflow-y-auto  top-22 p-2 bg-white duration-150 rounded-xl h-[80vh]  w-[300px] ${
        togglecart ? "right-1" : "-right-100"
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between">
          <button></button>
          <h4 className="text-2xl font-semibold">Cart</h4>
          <div></div>
        </div>

        {Cart.length === 0 ? (
          <div className="flex flex-col h-full items-center justify-center text-center text-gray-500 mx-2 ">
            <img src={emptycart} alt="" className="h-30" />
            <p>
              your Cart is empty back to{" "}
              <button onClick={togglec} className="cursor-pointer underline">
                Menu
              </button>
            </p>
          </div>
        ) : (
          Cart.map((item) => {
            return (
              <article
                key={item.id}
                className="flex border-dotted border-b-1 w-full mt-5 "
              >
                <div>
                  <img src={item.image_url} alt={item.Name} className="h-20" />
                </div>

                <div className=" flex-1 px-2">
                  <div>
                    <h5 className=" font-semibold">{item.Name}</h5>
                    <p className="text-[13px] text-gray-600">
                      {item.description}
                    </p>
                  </div>

                  <h5 className="font-semibold text-[14px] *:text-[#4D0610]">
                    {item.price * item.quantity}
                  </h5>

                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="rounded-full hover:cursor-pointer text-black text-xl 
            p-0 leading-none 
             text-center"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => IncreaseQuantity(item.id)}
                        className="rounded-full hover:cursor-pointer  text-black text-xl 
            p-0 leading-none 
             text-center"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item)}
                      className="hover:cursor-pointer"
                    >
                      <img src={Romove} alt="" className="h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
      <div className="flex flex-col justify-between w-full">
        <div className=" px-4 ">
          <h2 className="flex items-center justify-between w-full font-semibold">
            <p>Sub Total</p>
            <span>Rs {calculateTotalPrice()}</span>
          </h2>
          <span className="flex items-center justify-between w-full border-b-1 border-dotted py-2">
            <p>delivery fee</p>
            <span>Rs10</span>
          </span>
          <h2 className="flex items-center justify-between w-full font-semibold ">
            <p>Total</p>
            <span>Rs: {calculateTotalPrice() + 10}</span>
          </h2>
        </div>

        {toggleCheckOutFrom && <CheckOutForm />}
        <NavLink
          to="/Checkout"
          // onClick={togglfrom}
          className="w-full text-center text-white bg-buttons p-2 rounded-full mt-3 font-semibold hover:cursor-pointer"
        >
          Proceed to Checkout →
        </NavLink>
      </div>
    </div>
  );
};

export default Cart;
