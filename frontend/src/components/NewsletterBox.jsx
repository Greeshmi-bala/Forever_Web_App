import React from "react"

const NewsletterBox = () => {
  return (
    <div className="text-center my-20 px-4">

      {/* Heading */}
      <p className="text-2xl font-medium text-gray-800">
        Subscribe now & get 20% off
      </p>

      {/* Sub text */}
      <p className="text-gray-500 mt-3">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </p>

      {/* Form */}
      <form
        className="w-full sm:w-1/2 mx-auto flex items-center gap-2 mt-6 border border-gray-300"
      >
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="flex-1 px-4 py-3 outline-none text-sm"
        />

        <button
          type="submit"
          className="bg-black text-white px-8 py-3 text-sm"
        >
          SUBSCRIBE
        </button>
      </form>

    </div>
  )
}

export default NewsletterBox
