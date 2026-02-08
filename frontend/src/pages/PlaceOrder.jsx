import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const PlaceOrder = () => {
  const {
    currency,
    delivery_fee,
    getCartAmount,
    cartItems,
    backendUrl,
    token,
    logoutUser,
  } = useContext(ShopContext);

  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("cod");

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/order/place`,
        {
          items: cartItems,
          address: formData,
          amount: getCartAmount() + delivery_fee,
          paymentMethod,
        },
        { headers: { token } }
      );

      if (res.data.success) {
        navigate("/orders");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="border-t pt-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">

          {/* DELIVERY FORM (UNCHANGED UI) */}
          <div>
            <h2 className="text-base font-medium mb-6">DELIVERY INFORMATION</h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <input name="firstName" placeholder="First name" className="input" onChange={handleChange} />
              <input name="lastName" placeholder="Last name" className="input" onChange={handleChange} />
            </div>

            <input name="email" placeholder="Email" className="input mb-4" onChange={handleChange} />
            <input name="street" placeholder="Street" className="input mb-4" onChange={handleChange} />

            <div className="grid grid-cols-2 gap-4 mb-4">
              <input name="city" placeholder="City" className="input" onChange={handleChange} />
              <input name="state" placeholder="State" className="input" onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <input name="zipcode" placeholder="Zipcode" className="input" onChange={handleChange} />
              <input name="country" placeholder="Country" className="input" onChange={handleChange} />
            </div>

            <input name="phone" placeholder="Phone" className="input" onChange={handleChange} />
          </div>

          {/* TOTALS */}
          <div>
            <h2 className="text-base font-medium mb-6">CART TOTALS</h2>

            <div className="space-y-3 mb-8">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{currency}{getCartAmount()}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{currency}{delivery_fee}</span>
              </div>

              <div className="flex justify-between font-medium border-t pt-3">
                <span>Total</span>
                <span>{currency}{getCartAmount() + delivery_fee}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="bg-black text-white px-12 py-3"
            >
              PLACE ORDER
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
