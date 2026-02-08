import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import { FiTrash2 } from "react-icons/fi"
import { useNavigate } from "react-router-dom"

const Cart = () => {
  const navigate = useNavigate()

  const {
    products,
    cartItems,
    currency,
    delivery_fee,
    updateQuantity,
    removeFromCart,
    getCartAmount,
  } = useContext(ShopContext)

  const cartList = []

  for (const itemId in cartItems) {
    for (const size in cartItems[itemId]) {
      const product = products.find(p => p._id === itemId)
      if (product) {
        cartList.push({
          ...product,
          size,
          quantity: cartItems[itemId][size],
        })
      }
    }
  }

  return (
    <div className="border-t pt-10">
      <div className="max-w-[1100px] mx-auto px-4">

        {/* TITLE + QUOTE */}
        <div className="mb-10">
          <h1 className="text-xl font-medium">
            YOUR CART <span className="ml-2 text-gray-400">—</span>
          </h1>

          {cartList.length > 0 && (
            <p className="mt-2 text-sm text-gray-500 italic">
              “Almost there ✨ Your perfect picks are waiting to be yours.”
            </p>
          )}
        </div>

        {/* EMPTY CART */}
        {cartList.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg font-medium mb-2">
              Your cart feels a little empty 🛒
            </p>

            <p className="text-sm text-gray-500 mb-6">
              Add something you love — great style is just one click away ✨
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="bg-black text-white px-8 py-3 text-sm
                         hover:bg-gray-800 transition"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-12">

            {/* LEFT */}
            <div className="md:col-span-2 space-y-8">
              {cartList.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[90px_1fr_140px_40px]
                             gap-6 items-center border-b pb-6"
                >
                  <img
                    src={item.image[0]}
                    alt={item.name}
                    className="w-20 h-24 object-cover"
                  />

                  <div>
                    <p className="font-medium text-gray-800">
                      {item.name}
                    </p>

                    <div className="flex items-center gap-3 mt-2
                                    text-sm text-gray-600">
                      <span>{currency}{item.price}</span>
                      <span className="border px-2 py-1 text-xs">
                        Size: {item.size}
                      </span>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center border w-fit">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          Math.max(1, item.quantity - 1)
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      –
                    </button>

                    <span className="px-4">{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          Math.min(10, item.quantity + 1)
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() =>
                      removeFromCart(item._id, item.size)
                    }
                    className="text-gray-400 hover:text-black"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div className="border p-6 h-fit">

              <p className="text-lg font-medium mb-2">
                CART TOTALS
              </p>

              <p className="text-xs text-gray-500 mb-6 italic">
                “Good things come to those who checkout 😉”
              </p>

              <div className="flex justify-between mb-4 text-sm">
                <span>Subtotal</span>
                <span>{currency}{getCartAmount().toFixed(2)}</span>
              </div>

              <div className="flex justify-between mb-4 text-sm">
                <span>Shipping Fee</span>
                <span>{currency}{delivery_fee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-medium
                              border-t pt-4">
                <span>Total</span>
                <span>
                  {currency}{(getCartAmount() + delivery_fee).toFixed(2)}
                </span>
              </div>

              {/* TRUST LINE */}
              <p className="text-xs text-gray-500 mt-4">
                ✔ Secure checkout &nbsp; • &nbsp; ✔ Easy returns
              </p>

              {/* CHECKOUT */}
              <button
                onClick={() => navigate("/place-order")}
                className="w-full mt-6 bg-black text-white py-3
                           text-sm hover:bg-gray-800 transition"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
