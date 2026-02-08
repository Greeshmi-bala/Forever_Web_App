import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";

const Orders = () => {
  const { backendUrl, token, products, currency } =
    useContext(ShopContext);

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/order/user`,
        { headers: { token } }
      );

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  return (
    <div className="border-t pt-12">
      <div className="max-w-[1200px] mx-auto px-6">

        <h1 className="text-xl font-medium mb-10">
          MY ORDERS <span className="ml-2 text-gray-400">—</span>
        </h1>

        {orders.length === 0 && (
          <p className="text-gray-500 text-sm">
            You haven’t placed any orders yet.
          </p>
        )}

        {orders.map((order) => (
          <div key={order._id} className="mb-12 border-b pb-8">

            {/* ORDER HEADER */}
            <div className="flex justify-between text-sm text-gray-600 mb-6">
              <p>
                Order Date:{" "}
                {new Date(order.date).toDateString()}
              </p>
              <p className="font-medium">
                Total: {currency}{order.amount}
              </p>
            </div>

            {/* ORDER ITEMS */}
            <div className="space-y-6">
              {Object.keys(order.items).map((productId) => {
                const product = products.find(
                  (p) => p._id === productId
                );

                if (!product) return null;

                return Object.keys(order.items[productId]).map((size) => (
                  <div
                    key={productId + size}
                    className="flex items-center justify-between"
                  >
                    {/* PRODUCT INFO */}
                    <div className="flex items-center gap-6">
                      <img
                        src={product.image[0]}
                        alt={product.name}
                        className="w-20 h-24 object-cover"
                      />

                      <div>
                        <p className="font-medium text-gray-800">
                          {product.name}
                        </p>

                        <p className="text-sm text-gray-600">
                          {currency}{product.price} &nbsp; | Size: {size} &nbsp; | Qty:{" "}
                          {order.items[productId][size]}
                        </p>
                      </div>
                    </div>

                    {/* STATUS */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {order.status}
                    </div>
                  </div>
                ));
              })}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Orders;
