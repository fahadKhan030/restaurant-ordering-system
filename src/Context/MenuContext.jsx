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
    } else {
      setMenuItems(data);
    }
    setLoading(false);
  };

  return (
    <MenuContext.Provider value={{ menuItems, loading, error, fetchMenuItems }}>
      {children}
    </MenuContext.Provider>
  );
};

export default MenuProvider;
