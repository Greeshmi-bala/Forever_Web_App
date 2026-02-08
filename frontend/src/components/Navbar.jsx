import { NavLink, useNavigate } from "react-router-dom"
import {
  FiSearch,
  FiUser,
  FiShoppingBag,
  FiMenu,
  FiPackage
} from "react-icons/fi"
import { useState, useContext, useEffect } from "react"
import { ShopContext } from "../context/ShopContext"

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  const {
    setShowSearch,
    getCartCount,
    token,
    logoutUser
  } = useContext(ShopContext)

  // shadow only when scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinkStyle = ({ isActive }) =>
    `relative pb-1 tracking-wide transition-all duration-300
     ${isActive
        ? "text-gray-900 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-gray-900"
        : "text-gray-500 hover:text-gray-900 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gray-900 hover:after:w-full after:transition-all after:duration-300"
     }`

  const handleLogout = () => {
    logoutUser()
    navigate("/")
  }

  return (
    <>
      <div
        className={`sticky top-0 z-50 bg-white transition-all duration-300
          ${scrolled ? "shadow-sm" : ""}
        `}
      >
        <div
          className="flex items-center justify-between
                     px-6 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]
                     py-5"
        >

          {/* LOGO */}
          <NavLink to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Forever Logo"
              className="w-36 hover:opacity-90 transition"
            />
          </NavLink>

          {/* NAV LINKS */}
          <ul className="hidden md:flex gap-12 text-sm font-medium">
            <NavLink to="/" className={navLinkStyle}>HOME</NavLink>
            <NavLink to="/collection" className={navLinkStyle}>COLLECTION</NavLink>
            <NavLink to="/about" className={navLinkStyle}>ABOUT</NavLink>
            <NavLink to="/contact" className={navLinkStyle}>CONTACT</NavLink>
          </ul>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-6 text-gray-600 text-xl">

            <FiSearch
              title="Search products"
              className="cursor-pointer transition
                         hover:text-gray-900 hover:scale-110"
              onClick={() => setShowSearch(true)}
            />

            {token && (
              <NavLink to="/orders" title="My Orders">
                <FiPackage
                  className="cursor-pointer transition
                             hover:text-gray-900 hover:scale-110"
                />
              </NavLink>
            )}

            {token ? (
              <span
                onClick={handleLogout}
                className="text-sm cursor-pointer
                           text-gray-600 hover:text-gray-900 transition"
              >
                Logout
              </span>
            ) : (
              <NavLink to="/login" title="Account">
                <FiUser
                  className="cursor-pointer transition
                             hover:text-gray-900 hover:scale-110"
                />
              </NavLink>
            )}

            <NavLink to="/cart" className="relative" title="Cart">
              <FiShoppingBag
                className="transition hover:text-gray-900 hover:scale-110"
              />

              {getCartCount() > 0 && (
                <span
                  className="absolute -top-2 -right-2 bg-black text-white
                             text-[10px] w-4 h-4 flex items-center justify-center
                             rounded-full animate-pulse"
                >
                  {getCartCount()}
                </span>
              )}
            </NavLink>

            <FiMenu
              onClick={() => setVisible(true)}
              className="md:hidden cursor-pointer text-2xl
                         hover:text-gray-900 transition"
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
