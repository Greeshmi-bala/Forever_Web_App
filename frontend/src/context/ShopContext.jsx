import { createContext, useEffect, useState } from "react"
import axios from "axios"

export const ShopContext = createContext(null)

const ShopContextProvider = ({ children }) => {
  const currency = "$"
  const delivery_fee = 10
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  // 🔐 AUTH
  const [token, setToken] = useState(localStorage.getItem("token") || "")

  // 🛍️ PRODUCTS
  const [products, setProducts] = useState([])

  // 🛒 CART
  const [cartItems, setCartItems] = useState({})

  // 🔍 SEARCH
  const [search, setSearch] = useState("")
  const [showSearch, setShowSearch] = useState(false)

  // ---------------- AUTH ----------------
  const loginUser = (token) => {
    setToken(token)
    localStorage.setItem("token", token)
  }

  const logoutUser = () => {
    setToken("")
    setCartItems({})
    localStorage.removeItem("token")
  }

  // ---------------- PRODUCTS ----------------
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/product/list`)
      if (res.data.success) {
        setProducts(res.data.products)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // ---------------- CART ↔ DB ----------------
  const syncCartToDB = async (updatedCart) => {
    if (!token) return

    try {
      await axios.post(
        `${backendUrl}/api/cart/update`,
        { cartData: updatedCart },
        { headers: { token } }
      )
    } catch (error) {
      console.log(error)
    }
  }

  const fetchCartFromDB = async () => {
    if (!token) return

    try {
      const res = await axios.get(
        `${backendUrl}/api/cart/get`,
        { headers: { token } }
      )

      if (res.data.success) {
        setCartItems(res.data.cartData || {})
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCartFromDB()
  }, [token])

  // ---------------- CART LOGIC ----------------
  const addToCart = (itemId, size) => {
    if (!size) return

    setCartItems(prev => {
      const copy = { ...prev }
      if (!copy[itemId]) copy[itemId] = {}

      copy[itemId][size] = Math.min(10, (copy[itemId][size] || 0) + 1)

      syncCartToDB(copy) // ✅ SAVE TO DB
      return copy
    })
  }

  const updateQuantity = (itemId, size, quantity) => {
    if (quantity < 1 || quantity > 10) return

    setCartItems(prev => {
      const copy = { ...prev }
      if (!copy[itemId]) return prev

      copy[itemId][size] = quantity
      syncCartToDB(copy)
      return copy
    })
  }

  const removeFromCart = (itemId, size) => {
    setCartItems(prev => {
      const copy = { ...prev }
      if (!copy[itemId]) return prev

      delete copy[itemId][size]
      if (Object.keys(copy[itemId]).length === 0) {
        delete copy[itemId]
      }

      syncCartToDB(copy)
      return copy
    })
  }

  // ---------------- TOTALS ----------------
  const getCartAmount = () => {
    let total = 0
    for (const itemId in cartItems) {
      const product = products.find(p => p._id === itemId)
      if (!product) continue

      for (const size in cartItems[itemId]) {
        total += product.price * cartItems[itemId][size]
      }
    }
    return total
  }

  const getCartCount = () => {
    let total = 0
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        total += cartItems[itemId][size]
      }
    }
    return total
  }

  const value = {
    products,
    currency,
    delivery_fee,
    backendUrl,

    token,
    loginUser,
    logoutUser,

    search,
    setSearch,
    showSearch,
    setShowSearch,

    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    getCartAmount,
    getCartCount,
  }

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider
