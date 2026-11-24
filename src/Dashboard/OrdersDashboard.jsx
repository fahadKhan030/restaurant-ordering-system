import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// Fetch orders with their food items and menu details
const ORDER_SELECT = `
  *,
  order_items!order_items_order_id_fkey (
    id,
    menu_items_id,
    quantity,
    price,
    menu_items!order_items_menu_items_id_fkey (*)
  )
`;

const OrdersDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [notification, setNotification] = useState("");
  const [error, setError] = useState("");

  // Store the ID of the order that is currently expanded
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    let mounted = true;

    // Fetch an individual order with its items
    const fetchSingleOrder = async (orderId) => {
      const { data, error } = await supabase
        .from("customer_detail")
        .select(ORDER_SELECT)
        .eq("id", orderId)
        .single();

      if (error) {
        console.error("Order fetching error:", error);
        return null;
      }

      return data;
    };

    // Fetch all existing orders
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from("customer_detail")
        .select(ORDER_SELECT)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);

        if (mounted) {
          setError(error.message);
        }

        return;
      }

      if (mounted) {
        setOrders((previous) => {
          const orderMap = new Map(
            (data || []).map((order) => [order.id, order]),
          );

          previous.forEach((order) => {
            orderMap.set(order.id, order);
          });

          return Array.from(orderMap.values()).sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at),
          );
        });
      }
    };

    // Listen for new orders
    const channel = supabase
      .channel("restaurant-orders")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "customer_detail",
        },
        async (payload) => {
          console.log("NEW ORDER RECEIVED:", payload.new);

          const newOrder = await fetchSingleOrder(payload.new.id);

          if (!newOrder || !mounted) return;

          setOrders((previous) => [
            newOrder,
            ...previous.filter((order) => order.id !== newOrder.id),
          ]);

          setNotification(`New Order #${newOrder.id} from ${newOrder.name}`);
        },
      )
      .subscribe((status) => {
        console.log("Realtime status:", status);
      });

    fetchOrders();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  console.log("Orders:", orders);

  return (
    <div className="min-h-screen flex-1 bg-gray-100 p-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      <div className="mt-4 flex items-center gap-4">
        <input
          type="search"
          placeholder="Search orders..."
          className="border border-gray-300 rounded-md py-1 px-4 outline-none"
        />
      </div>

      {/* New order notification */}
      {notification && (
        <div className="bg-green-100 w-[25  0px] text-green-800 p-4 rounded-lg mt-5">
          🔔 {notification}
        </div>
      )}

      {error && <p className="mt-4 text-red-600">{error}</p>}

      {/* All orders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {orders.map((order) => {
          // Check if this particular order is expanded
          const showAll = expandedOrder === order.id;

          // Show all items if expanded, otherwise show only first 2
          const visibleItems = showAll
            ? order.order_items
            : order.order_items?.slice(0, 2);

          return (
            <div
              key={order.id}
              className="flex flex-col justify-around  bg-white rounded-xl p-3 md:p-4  shadow-sm"
            >
              {/* Order heading */}
              <div className="flex gap-2  items-center">
                <h2 className="text-md bg-[#4C0611] rounded-xl p-1 w-8 h-auto text-white text-center font-semibold">
                  {order.id}
                </h2>
                <h4 className="text-xl">{order.name}</h4>
              </div>

              {/* Customer information */}
              <ul className="mt-3">
                <li className="text-sm text-gray-600">{order.phone}</li>

                <li className="text-sm text-gray-600">{order.address}</li>
              </ul>

              {/* Ordered food items */}
              <div className="mt-6 border-t pt-5">
                <h3 className="text-lg font-semibold"></h3>

                <div className="space-y-1">
                  {visibleItems?.map((item) => {
                    const menuItem = Array.isArray(item.menu_items)
                      ? item.menu_items[0]
                      : item.menu_items;

                    const itemName =
                      menuItem?.Name ||
                      menuItem?.name ||
                      `Menu Item #${item.menu_items_id}`;

                    const unitPrice = Number(item.price);
                    const quantity = Number(item.quantity);

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          <div className="flex items-center gap-2 text-gray-800">
                            <p className="text-sm">{quantity} ×</p>

                            <h4 className="text-sm font-semibold">
                              {itemName}
                            </h4>
                          </div>
                        </div>

                        <p className="font-semibold text-sm text-gray-800">
                          Rs. {(unitPrice * quantity).toLocaleString("en-PK")}
                        </p>
                      </div>
                    );
                  })}

                  {/* No items */}
                  {(!order.order_items || order.order_items.length === 0) && (
                    <p className="text-gray-500">
                      No items found for this order.
                    </p>
                  )}

                  {/* See More / See Less */}
                  {order.order_items?.length > 2 && (
                    <button
                      onClick={() =>
                        setExpandedOrder(showAll ? null : order.id)
                      }
                      className="text-sm text-blue-600 hover:cursor-pointer"
                    >
                      {showAll ? "See less" : "See more..."}
                    </button>
                  )}
                </div>
              </div>

              {/* Final order total */}
              <div className="flex justify-between items-center border-t pt-5 mt-5">
                <span className="text-md font-semibold">Total Amount</span>

                <span className="text-md font-semi  bold bg-[#4C0611] text-white px-2 py-1   rounded-md">
                  Rs. {Number(order.total).toLocaleString("en-PK")}
                </span>
              </div>
            </div>
          );
        })}

        {orders.length === 0 && !error && (
          <p className="text-gray-500">No orders received yet.</p>
        )}
      </div>
    </div>
  );
};

export default OrdersDashboard;
