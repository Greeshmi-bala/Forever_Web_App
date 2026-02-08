import { useEffect, useState } from "react"
import { FiX } from "react-icons/fi"

const WelcomeCharm = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("welcomeShown")

    if (!alreadyShown) {
      setShow(true)
      sessionStorage.setItem("welcomeShown", "true")

      // auto-hide after 4 seconds
      const timer = setTimeout(() => {
        setShow(false)
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [])

  if (!show) return null

  return (
    <div className="welcome-charm">
      {/* Rope */}
      <div className="rope"></div>

      {/* Charm box */}
      <div className="charm-box">
        {/* Close */}
        <button
          onClick={() => setShow(false)}
          className="close-btn"
          aria-label="Close"
        >
          <FiX size={16} />
        </button>

        {/* Monkey image */}
        <img
          src="/monkey.png"
          alt="Welcome to Forever"
          className="w-20 mx-auto mb-3"
        />

        {/* Text */}
        <p className="text-sm font-medium text-gray-800">
          Welcome to <span className="font-semibold">Forever</span> 🤍
        </p>

        <p className="text-xs text-gray-500 mt-1">
          Timeless styles, made for you
        </p>
      </div>
    </div>
  )
}

export default WelcomeCharm
