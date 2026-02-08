import React, { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title"
import ProductItem from "./ProductItem"

const BestSeller = () => {
  const { products } = useContext(ShopContext)
  const [bestSeller, setBestSeller] = useState([])

  useEffect(() => {
    const bestProducts = products.filter((item) => item.bestseller)
    setBestSeller(bestProducts.slice(0, 5))
  }, [products])

  return (
    <div className="my-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">

      {/* Title */}
      <div className="text-center mb-12">
        <Title text1="BEST" text2="SELLERS" />
        <p className="mt-4 text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
          Our most loved and best performing products.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
        {bestSeller.map((item) => (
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
  )
}

export default BestSeller
