import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "../components/Title"
import ProductItem from "../components/ProductItem"
import { FiSearch, FiX } from "react-icons/fi"

const Collection = () => {
  const {
    products,
    search,
    setSearch,
    showSearch,
    setShowSearch,
  } = useContext(ShopContext)

  const [filterProducts, setFilterProducts] = useState([])
  const [categoryFilter, setCategoryFilter] = useState([])
  const [typeFilter, setTypeFilter] = useState([])
  const [sortType, setSortType] = useState("relevant")

  // ===== CATEGORY TOGGLE =====
  const toggleCategory = (e) => {
    const value = e.target.value
    setCategoryFilter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    )
  }

  // ===== TYPE TOGGLE =====
  const toggleType = (e) => {
    const value = e.target.value
    setTypeFilter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    )
  }

  // ===== FILTER + SORT + SEARCH =====
  useEffect(() => {
    let temp = [...products]

    // 🔍 SEARCH
    if (search.trim() !== "") {
      temp = temp.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // CATEGORY FILTER
    if (categoryFilter.length > 0) {
      temp = temp.filter((item) =>
        categoryFilter.includes(item.category)
      )
    }

    // TYPE FILTER
    if (typeFilter.length > 0) {
      temp = temp.filter((item) =>
        typeFilter.includes(item.subCategory)
      )
    }

    // SORT
    if (sortType === "low-high") {
      temp.sort((a, b) => a.price - b.price)
    } else if (sortType === "high-low") {
      temp.sort((a, b) => b.price - a.price)
    }

    setFilterProducts(temp)
  }, [products, categoryFilter, typeFilter, sortType, search])

  return (
    <div className="border-t border-gray-200 pt-10">

      {/* ✅ ONLY SMALL SEARCH BAR */}
      {showSearch && (
        <div className="mb-8 flex justify-center">
          <div className="relative w-full max-w-[420px]">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full py-3 pl-12 pr-12 rounded-full border border-gray-300 text-sm outline-none"
            />

            <FiX
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
              onClick={() => {
                setSearch("")
                setShowSearch(false)
              }}
            />
          </div>
        </div>
      )}

      <div className="max-w-[1100px] mx-auto px-4">
        <div className="flex flex-col sm:flex-row gap-10">

          {/* ================= FILTERS ================= */}
          <div className="w-full sm:w-[220px] shrink-0">
            <p className="text-base mb-4 text-gray-800">FILTERS</p>

            <div className="border border-gray-200 p-4 mb-5">
              <p className="mb-3 text-sm font-medium text-gray-700">
                CATEGORIES
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-600">
                <label className="flex gap-2">
                  <input type="checkbox" value="Men" onChange={toggleCategory} />
                  Men
                </label>
                <label className="flex gap-2">
                  <input type="checkbox" value="Women" onChange={toggleCategory} />
                  Women
                </label>
                <label className="flex gap-2">
                  <input type="checkbox" value="Kids" onChange={toggleCategory} />
                  Kids
                </label>
              </div>
            </div>

            <div className="border border-gray-200 p-4">
              <p className="mb-3 text-sm font-medium text-gray-700">
                TYPE
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-600">
                <label className="flex gap-2">
                  <input type="checkbox" value="Topwear" onChange={toggleType} />
                  Topwear
                </label>
                <label className="flex gap-2">
                  <input type="checkbox" value="Bottomwear" onChange={toggleType} />
                  Bottomwear
                </label>
                <label className="flex gap-2">
                  <input type="checkbox" value="Winterwear" onChange={toggleType} />
                  Winterwear
                </label>
              </div>
            </div>
          </div>

          {/* ================= PRODUCTS ================= */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <Title text1="ALL" text2="COLLECTIONS" />

              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="border border-gray-300 px-3 py-2 text-sm text-gray-600"
              >
                <option value="relevant">Sort by: Relevant</option>
                <option value="low-high">Sort by: Low to High</option>
                <option value="high-low">Sort by: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
              {filterProducts.map((item) => (
                <ProductItem
                  key={item._id}
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Collection
