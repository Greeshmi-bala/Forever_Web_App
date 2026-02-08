import React from "react"
import Title from "../components/Title"
import { assets } from "../assets/assets"

const About = () => {
  return (
    <div className="border-t">

      {/* ===== TITLE ===== */}
      <div className="text-center pt-8">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* ===== ABOUT CONTENT ===== */}
      <div className="max-w-[1200px] mx-auto px-6 my-12
                      flex flex-col md:flex-row gap-16 items-center">

        {/* Image */}
        <img
          src={assets.about_img}
          alt="About"
          className="w-full md:max-w-[450px]"
        />

        {/* Text */}
        <div className="text-gray-600 md:w-2/4 flex flex-col gap-6 text-sm leading-6">

          <p>
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: to provide a platform where customers can easily
            discover, explore, and purchase a wide range of products from the
            comfort of their homes.
          </p>

          <p>
            Since our inception, we've worked tirelessly to curate a diverse
            selection of high-quality products that cater to every taste and
            preference. From fashion and beauty to electronics and home
            essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.
          </p>

          <h3 className="text-black font-medium mt-2">Our Mission</h3>

          <p>
            Our mission at Forever is to empower customers with choice,
            convenience, and confidence. We're dedicated to providing a seamless
            shopping experience that exceeds expectations, from browsing and
            ordering to delivery and beyond.
          </p>
        </div>
      </div>

      {/* ===== WHY CHOOSE US ===== */}
      <div className="max-w-[1200px] mx-auto px-6 my-20">

        <h2 className="text-lg font-medium mb-10">
          WHY CHOOSE US <span className="text-gray-300 ml-2">—</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="border p-8 text-sm text-gray-600">
            <h4 className="font-medium text-black mb-3">
              Quality Assurance:
            </h4>
            <p>
              We meticulously select and vet each product to ensure it meets
              our stringent quality standards.
            </p>
          </div>

          <div className="border p-8 text-sm text-gray-600">
            <h4 className="font-medium text-black mb-3">
              Convenience:
            </h4>
            <p>
              With our user-friendly interface and hassle-free ordering
              process, shopping has never been easier.
            </p>
          </div>

          <div className="border p-8 text-sm text-gray-600">
            <h4 className="font-medium text-black mb-3">
              Exceptional Customer Service:
            </h4>
            <p>
              Our team of dedicated professionals is here to assist you the
              way, ensuring your satisfaction is our top priority.
            </p>
          </div>

        </div>
      </div>

      {/* ===== SUBSCRIBE ===== */}
      <div className="text-center my-20 px-6">

        <h2 className="text-xl font-medium mb-3">
          Subscribe now & get 20% off
        </h2>

        <p className="text-gray-500 text-sm mb-8">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>

        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="border px-4 py-3 w-64 text-sm outline-none"
          />
          <button className="bg-black text-white px-6 text-sm">
            SUBSCRIBE
          </button>
        </div>

      </div>
    </div>
  )
}

export default About
