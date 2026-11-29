import { createContext, useState, useEffect } from "react";
import { supabase } from "../lib/Supabase";

export const MenuContext = createContext();

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch menu items from Supabase
  const fetchMenuItems = async () => {
    setLoading(true);

    const { data, error } = await supabase.from("menu_items").select("*");

    if (error) {
      setError(error);
      console.error("Error fetching menu items:", error);
    } else {
      console.log("Fetched menu items:", data);
      setMenuItems(data);
      console.log("Menu items state updated:", menuItems);
    }
    setLoading(false);
  };

  const deleteMenuItem = async (id) => {
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) {
      console.error("Error deleting menu item:", error);
    } else {
      setMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  return (
    <MenuContext.Provider
      value={{ menuItems, loading, error, fetchMenuItems, deleteMenuItem }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export default MenuProvider;
