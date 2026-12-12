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
  const [toggleMenu, settoggleMenu] = useState(false);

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
  // delete menu item from Supabase and update state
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
  const HandleFilters = (query, selectedCategory = category) => {
    setSearchQuery(query);
    setCategory(selectedCategory);

    const searchedFilter = allMenuItems.filter((item) => {
      const marthchSerchQuery =
        item.Name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());

      const ButtonCategory = selectedCategory.trim().toLowerCase();
      const itemCategory = item.category.trim().toLowerCase();

      console.log("ButtonCategory:", ButtonCategory);
      console.log("itemCategory:", itemCategory);

      const matchCategory =
        ButtonCategory === "all" || itemCategory === ButtonCategory.trim();

      return marthchSerchQuery && matchCategory;
    });
    setMenuItems(searchedFilter);
  };
  //toggle dashboard navigation Bar
  const toggleMenuHandler = () => {
    settoggleMenu((prev) => !prev);
    console.log("toggleMenu state:", toggleMenu);
  };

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
        searchQuery,
        category,
        setCategory,
        HandleFilters,
        toggleMenu,
        toggleMenuHandler,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export default MenuProvider;
