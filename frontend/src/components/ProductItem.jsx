import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price, bestseller, rating, numReviews }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      className="group block bg-white rounded-xl overflow-hidden
                 border transition-all duration-300
                 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative overflow-hidden">
        <img
          src={image[0]}
          alt={name}
          className="w-full h-[280px] object-cover
                     transition duration-500 group-hover:scale-110"
        />

        {bestseller && (
          <span className="absolute top-3 left-3 bg-black text-white
                           text-[10px] px-3 py-1 rounded-full">
            BEST SELLER
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-sm font-medium text-gray-800 line-clamp-2">
          {name}
        </p>

        {/* ⭐ RATING */}
        <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
          ⭐ {rating?.toFixed(1) || "0.0"} ({numReviews || 0})
        </div>

        <p className="mt-2 text-sm font-semibold">
          {currency}{price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
