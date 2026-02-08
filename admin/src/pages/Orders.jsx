import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const token = localStorage.getItem("adminToken");

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  // FETCH ALL ORDERS
  const fetchOrders = async () => {
    const res = await axios.get(
      `${backendUrl}/api/order/admin/all`,
      { headers: { token } }
    );

    if (res.data.success) {
      setOrders(res.data.orders);
    }
  };

  // FETCH PRODUCTS (FOR IMAGES & NAMES)
  const fetchProducts = async () => {
    const res = await axios.get(`${backendUrl}/api/product/list`);
    if (res.data.success) {
      setProducts(res.data.products);
    }
  };

  // UPDATE ORDER STATUS
  const updateStatus = async (orderId, status) => {
    await axios.post(
      `${backendUrl}/api/order/admin/status`,
      { orderId, status },
      { headers: { token } }
    );

    fetchOrders(); // refresh
  };

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">All Orders</h1>

      {orders.map(order => (
        <div
          key={order._id}
          className="bg-white border rounded-lg mb-6 p-6"
        >
          {/* ORDER HEADER */}
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Total:</b> ${order.amount}</p>
          </div>

          {/* CUSTOMER INFO */}
          <div className="text-sm text-gray-600 mb-4">
            <p>
              <b>Customer:</b> {order.address.firstName}{" "}
              {order.address.lastName}
            </p>
            <p>
              <b>Address:</b> {order.address.street},{" "}
              {order.address.city}, {order.address.state}
            </p>
            <p>
              <b>Phone:</b> {order.address.phone}
            </p>
          </div>

          {/* ITEMS */}
          <div className="space-y-4">
            {Object.keys(order.items).map(productId => {
              const product = products.find(p => p._id === productId);
              if (!product) return null;

              return Object.keys(order.items[productId]).map(size => (
                <div
                  key={productId + size}
                  className="flex items-center gap-6"
                >
                  <img
                    src={product.image[0]}
                    alt={product.name}
                    className="w-16 h-20 object-cover"
                  />

                  <div className="text-sm">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-gray-600">
                      Size: {size} | Qty:{" "}
                      {order.items[productId][size]}
                    </p>
                  </div>
                </div>
              ));
            })}
          </div>

          {/* STATUS */}
          <div className="mt-6 flex items-center gap-4">
            <p className="text-sm font-medium">Status:</p>

            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(order._id, e.target.value)
              }
              className="border px-3 py-1 text-sm"
            >
              <option>Order Placed</option>
              <option>Shipped</option>
              <option>Out for Delivery</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
