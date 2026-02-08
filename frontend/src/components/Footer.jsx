import React from "react"
import {
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiMail,
  FiLock,
  FiTruck,
  FiRefreshCcw,
} from "react-icons/fi"

const Footer = () => {
  return (
    <footer className="mt-24 bg-gray-50">

      {/* ================= TRUST STRIP ================= */}
      <div className="border-b">
        <div className="max-w-[1200px] mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <FiTruck className="text-2xl text-gray-800" />
            <p className="text-sm font-medium">Free & Fast Delivery</p>
            <p className="text-xs text-gray-500">
              On all orders above $100
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <FiRefreshCcw className="text-2xl text-gray-800" />
            <p className="text-sm font-medium">Easy Returns</p>
            <p className="text-xs text-gray-500">
              7 days hassle-free returns
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <FiLock className="text-2xl text-gray-800" />
            <p className="text-sm font-medium">Secure Payments</p>
            <p className="text-xs text-gray-500">
              100% protected checkout
            </p>
          </div>
        </div>
      </div>

      {/* ================= MAIN FOOTER ================= */}
      <div className="max-w-[1200px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-14 text-sm text-gray-600">

        {/* BRAND */}
        <div>
          <img src="/logo.png" alt="Forever Logo" className="w-36 mb-5" />
          <p className="leading-6 mb-6">
            Forever brings timeless fashion crafted with elegance,
            comfort, and confidence — designed to make every day
            feel effortlessly stylish.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 text-lg text-gray-600">
            <FiInstagram className="cursor-pointer hover:text-black" />
            <FiTwitter className="cursor-pointer hover:text-black" />
            <FiFacebook className="cursor-pointer hover:text-black" />
          </div>
        </div>

        {/* COMPANY */}
        <div>
          <p className="text-base font-medium text-gray-800 mb-5">
            COMPANY
          </p>
          <ul className="flex flex-col gap-3">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">About Us</li>
            <li className="hover:text-black cursor-pointer">Collections</li>
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <p className="text-base font-medium text-gray-800 mb-5">
            SUPPORT
          </p>
          <ul className="flex flex-col gap-3">
            <li className="hover:text-black cursor-pointer">Contact Us</li>
            <li className="hover:text-black cursor-pointer">FAQs</li>
            <li className="hover:text-black cursor-pointer">Shipping</li>
            <li className="hover:text-black cursor-pointer">Returns</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <p className="text-base font-medium text-gray-800 mb-5">
            STAY CONNECTED
          </p>

          <p className="text-xs mb-4">
            Subscribe for exclusive offers, early access, and style inspiration.
          </p>

          <div className="flex items-center border bg-white">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 text-sm outline-none"
            />
            <button className="px-4">
              <FiMail className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Forever. Crafted with care 🤍
      </div>
    </footer>
  )
}

export default Footer
