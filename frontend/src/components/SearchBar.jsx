import { useContext } from "react"
import { useLocation } from "react-router-dom"
import { ShopContext } from "../context/ShopContext"

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext)

  const location = useLocation()

  // ❌ NOT on collection → don’t render
  if (location.pathname !== "/collection") return null

  return (
    showSearch && (
      <div className="border-t border-b border-gray-200 py-4">
        <div className="max-w-[1200px] mx-auto px-4 flex gap-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="flex-1 border border-gray-300 px-4 py-2 text-sm outline-none"
          />
          <button
            onClick={() => setShowSearch(false)}
            className="text-sm text-gray-600"
          >
            Close
          </button>
        </div>
      </div>
    )
  )
}

export default SearchBar
