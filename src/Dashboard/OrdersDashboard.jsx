import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Menutogggle from "../../src//components/Menutoggle/Menutogggle";

const ORDER_SELECT = `
  *,
  order_items!order_items_order_id_fkey (
    id,
    menu_items_id,
    item_name,
    item_image,
    quantity,
    price
  )
`;

const OrdersDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [notification, setNotification] = useState("");
  const [error, setError] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    let mounted = true;

    // Fetch one order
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

    // Fetch all orders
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
        setOrders(data || []);
      }
    };

    // Realtime new orders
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

  return (
    <div className="min-h-screen flex-1 bg-gray-100 p-6">
      <div className="flex items-center gap-2">
        <Menutogggle />
        <h1 className="text-3xl font-bold">Orders</h1>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <input
          type="search"
          placeholder="Search orders..."
          className="border border-gray-300 rounded-md py-1 px-4 outline-none"
        />
      </div>

      {/* New order notification */}
      {notification && (
        <div className="bg-green-100 text-green-800 p-4 rounded-lg mt-5">
          🔔 {notification}
        </div>
      )}

      {error && <p className="mt-4 text-red-600">{error}</p>}

      {/* All orders */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mt-6">
        {orders.map((order) => {
          const showAll = expandedOrder === order.id;

          const visibleItems = showAll
            ? order.order_items
            : order.order_items?.slice(0, 2);

          return (
            <div
              key={order.id}
              className="flex flex-col justify-around bg-white rounded-xl p-3 md:p-4 shadow-sm"
            >
              {/* Order heading */}
              <div className="flex gap-2 items-center">
                <h2 className="text-md bg-[#4C0611] rounded-xl p-1 w-8 text-white text-center font-semibold">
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
              <div className="pt-3 border-t   ">
                <h3 className="text-lg font-semibold">Ordered Items</h3>

                <div className=" mt-1">
                  {visibleItems?.map((item) => {
                    const itemName =
                      item.item_name || `Menu Item #${item.menu_items_id}`;

                    const unitPrice = Number(item.price);
                    const quantity = Number(item.quantity);

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2s"
                      >
                        <div className="flex items-center gap-2">
                          {item.item_image && (
                            <img
                              src={item.item_image}
                              alt={itemName}
                              className="w-12 h-12 object-cover rounded-md"
                            />
                          )}

                          <div className="flex items-center gap-2">
                            <p className="text-sm">{quantity}×</p>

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

              {/* Order total */}
              <div className="flex justify-between items-center border-t pt-5 mt-5">
                <span className="text-md font-semibold">Total Amount</span>

                <span className="text-md font-semibold bg-[#4C0611] text-white px-2 py-1 rounded-md">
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
