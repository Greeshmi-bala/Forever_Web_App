import { useContext, useState } from "react"
import { useParams } from "react-router-dom"
import { ShopContext } from "../context/ShopContext"
import axios from "axios"

const Product = () => {
  const { productId } = useParams()
  const { products, currency, addToCart, backendUrl, token } =
    useContext(ShopContext)

  const product = products.find((item) => item._id === productId)

  const [imageIndex, setImageIndex] = useState(0)
  const [size, setSize] = useState("")
  const [showToast, setShowToast] = useState(false)

  // ⭐ REVIEW STATE
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  if (!product) return null

  const handleAddToCart = () => {
    if (!size) {
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2000)
      return
    }
    addToCart(product._id, size)
  }

  // ⭐ SUBMIT REVIEW
  const submitReview = async () => {
    if (!rating || !comment) return alert("Please add rating & comment")

    try {
      setLoading(true)
      await axios.post(
        `${backendUrl}/api/product/review`,
        {
          productId: product._id,
          rating,
          comment,
        },
        { headers: { token } }
      )

      alert("Review submitted")
      setRating(0)
      setComment("")
      window.location.reload()
    } catch (error) {
      console.log(error)
      alert("Unable to submit review")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="border-t pt-10">

      {/* 🔔 Toast */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50
                        bg-black text-white text-sm px-6 py-3
                        rounded-full shadow-lg">
          Please select a size
        </div>
      )}

      <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-2 gap-14">

        {/* ================= IMAGES ================= */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {product.image.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setImageIndex(index)}
                alt=""
                className={`w-20 h-24 object-cover cursor-pointer border
                  ${
                    imageIndex === index
                      ? "border-black"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
              />
            ))}
          </div>

          <div className="overflow-hidden flex-1">
            <img
              src={product.image[imageIndex]}
              alt={product.name}
              className="w-full h-[500px] object-cover hover:scale-110 transition"
            />
          </div>
        </div>

        {/* ================= DETAILS ================= */}
        <div>
          <h1 className="text-2xl font-medium mb-2">
            {product.name}
          </h1>

          {/* ⭐ RATING */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            ⭐ {product.rating?.toFixed(1) || "0.0"}
            <span>({product.numReviews || 0} reviews)</span>
          </div>

          <p className="text-2xl font-semibold mb-4">
            {currency}{product.price}
          </p>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <p className="mb-3 font-medium text-sm">Select Size</p>

          <div className="flex gap-3 mb-8">
            {product.sizes.map((item) => (
              <button
                key={item}
                onClick={() => setSize(item)}
                className={`px-4 py-2 text-sm border
                  ${
                    size === item
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:border-black"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-10 py-3 text-sm hover:bg-gray-800"
          >
            ADD TO CART
          </button>
        </div>
      </div>

      {/* ================= REVIEWS ================= */}
      <div className="max-w-[1100px] mx-auto px-4 mt-16">
        <h2 className="text-lg font-medium mb-6">
          Customer Reviews
        </h2>

        {/* ADD REVIEW */}
        {token && (
          <div className="mb-10">
            <p className="text-sm font-medium mb-2">Your Rating</p>
            <div className="flex gap-2 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-xl ${
                    star <= rating ? "text-yellow-500" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your review..."
              className="w-full border p-3 text-sm mb-4"
            />

            <button
              onClick={submitReview}
              disabled={loading}
              className="bg-black text-white px-6 py-2 text-sm"
            >
              Submit Review
            </button>
          </div>
        )}

        {/* REVIEWS LIST */}
        {product.reviews?.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No reviews yet.
          </p>
        ) : (
          <div className="space-y-6">
            {product.reviews.map((review) => (
              <div key={review._id} className="border-b pb-4">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{review.name}</span>
                  <span className="text-yellow-500">
                    {"★".repeat(review.rating)}
                  </span>
                  {review.verified && (
                    <span className="text-green-600 text-xs">
                      ✔ Verified Purchase
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Product
