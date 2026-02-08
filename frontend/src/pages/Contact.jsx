import { assets } from "../assets/assets"

const Contact = () => {
  return (
    <div className="border-t pt-10">

      {/* TITLE */}
      <div className="text-center mb-14">
        <h2 className="text-2xl font-medium">
          CONTACT US <span className="text-gray-400 ml-2">—</span>
        </h2>
      </div>

      {/* CONTENT */}
      <div className="max-w-[1100px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT IMAGE */}
        <img
          src={assets.contact_img}
          alt="Contact"
          className="w-full max-w-[500px]"
        />

        {/* RIGHT CONTENT */}
        <div className="text-gray-600">

          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Our Store
          </h3>

          <p className="mb-4 leading-relaxed">
            54709 Willms Station<br />
            Suite 350, Washington, USA
          </p>

          <p className="mb-6 leading-relaxed">
            Tel: (415) 555-0132<br />
            Email: admin@forever.com
          </p>

          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Careers at Forever
          </h3>

          <p className="mb-6">
            Learn more about our teams and job openings.
          </p>

          <button
            className="border border-black px-8 py-3 text-sm
                       hover:bg-black hover:text-white transition"
          >
            Explore Jobs
          </button>
        </div>
      </div>

      {/* SUBSCRIBE SECTION */}
      <div className="text-center mt-28 mb-24 px-6">

        <h2 className="text-2xl font-medium mb-3">
          Subscribe now & get 20% off
        </h2>

        <p className="text-gray-500 mb-8">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>

        <div className="flex justify-center max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="border px-4 py-3 w-full outline-none"
          />
          <button
            className="bg-black text-white px-8 text-sm
                       hover:bg-gray-800 transition"
          >
            SUBSCRIBE
          </button>
        </div>
      </div>

    </div>
  )
}

export default Contact
