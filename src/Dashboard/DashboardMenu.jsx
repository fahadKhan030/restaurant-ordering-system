import { useContext, useState } from "react";
import { MenuContext } from "../Context/MenuContext.jsx";
import deleteIcon from "../assets/Remove.png";
import addIcon from "../assets/plus.png";
import From from "../components/Form.jsx";
import Menutogggle from "../components/Menutoggle/Menutogggle.jsx";

const DashboardMenu = () => {
  const { menuItems, deleteMenuItem } = useContext(MenuContext);
  const [showForm, setshowForm] = useState(false);

  return (
    <div className="bg-[#F9F6F3] w-full">
      {showForm && <From setshowForm={setshowForm} />}
      <div className="flex justify-between items-center p-5">
        <div className="flex items-center gap-2">
          <Menutogggle />
          <h1 className="text-2xl md:text-5xl font-bold text-[#4D0610] text-center ">
            Menu
          </h1>
        </div>

        <button
          className="flex gap-2 items-center bg-[#4D0610] px-4 py-2 rounded-full hover:bg-[#FD7C3A] hover:cursor-pointer"
          onClick={() => setshowForm(true)}
        >
          <img src={addIcon} alt="Add" className="w-3 h-3" />
          <span className="text-white font-semibold">Add</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 w-full lg:grid-rows-12 gap-5 px-4 py-10 bg-[#F9F6F3]">
        {menuItems.map((items) => {
          return (
            <div
              key={items.id}
              className="flex justify-between  items-center border border-gray-400 bg-white p-2 rounded-2xl"
            >
              <div className="flex justify-between gap-2 items-center">
                <img
                  src={items.image_url}
                  alt={items.name}
                  className="w-12  h-12"
                />
                <div>
                  <h1 className="font-semibold">{items.Name}</h1>
                  <p className="text-[13px] text-gray-500">
                    {items.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 items-end">
                <span>{items.price.toFixed(2)}</span>
                <button onClick={() => deleteMenuItem(items.id)}>
                  <img
                    src={deleteIcon}
                    alt="Delete"
                    className="w-5 h-5 hover:cursor-pointer"
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardMenu;
