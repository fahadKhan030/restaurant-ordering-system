import { createContext, useState, useEffect } from "react";
import { supabase } from "../lib/Supabase";

export const MenuContext = createContext();

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [allMenuItems, setAllMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");

  // Fetch menu items from Supabase
  const fetchMenuItems = async () => {
    setLoading(true);

    const { data, error } = await supabase.from("menu_items").select("*");

    if (error) {
      setError(error);
      console.error("Error fetching menu items:", error);
    } else {
      console.log("Fetched menu items:", data);
      setAllMenuItems(data);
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
      setAllMenuItems((prevItems) =>
        prevItems.filter((item) => item.id !== id),
      );

      setMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
    }
  };
  // filtered menu items based on search query
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setMenuItems(allMenuItems);

      return; // Reset to all items if search query is empty
    }
    const filteredItems = allMenuItems.filter(
      (Items) =>
        Items.Name.toLowerCase().includes(query.toLowerCase()) ||
        Items.description.toLowerCase().includes(query.toLowerCase()),
    );
    setMenuItems(filteredItems);
    console.log("Filtered menu items:", filteredItems);
  };

  const categoryFilter = () => {};

  useEffect(() => {
    fetchMenuItems();
  }, []);

  return (
    <MenuContext.Provider
      value={{
        menuItems,
        loading,
        error,
        fetchMenuItems,
        deleteMenuItem,
        setSearchQuery,
        handleSearch,
        searchQuery,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export default MenuProvider;
