const Hero = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <div className="flex flex-col sm:flex-row border border-gray-300">

        {/* LEFT */}
        <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 bg-white">
          <div className="text-[#414141]">

            <div className="flex items-center gap-2">
              <p className="w-8 md:w-11 h-[2px] bg-[#414141]" />
              <p className="font-medium text-sm md:text-base">
                OUR BESTSELLERS
              </p>
            </div>

            {/* Prata H1 */}
            <h1 className="font-prata text-3xl sm:py-3 lg:text-5xl leading-relaxed">
              Latest Arrivals
            </h1>

            <div className="flex items-center gap-2 cursor-pointer">
              <p className="font-semibold text-sm md:text-base">
                SHOP NOW
              </p>
              <p className="w-8 md:w-11 h-[1px] bg-[#414141]" />
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full sm:w-1/2 bg-[#fde3dc]">
          <img
            src="/hero_img.png"
            alt="Hero"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  )
}

export default Hero
