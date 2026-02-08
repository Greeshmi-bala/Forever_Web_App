const Title = ({ text1, text2 }) => {
  return (
    <div className="flex items-center justify-center gap-3 text-gray-600">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-wide">
        {text1} <span className="text-gray-900">{text2}</span>
      </h2>

      {/* Line */}
      <span className="w-10 h-[1px] bg-gray-400"></span>
    </div>
  )
}

export default Title
