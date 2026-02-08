import { useContext, useState } from "react"
import axios from "axios"
import { ShopContext } from "../context/ShopContext"
import { useNavigate } from "react-router-dom"

const Login = () => {
  const { backendUrl, loginUser } = useContext(ShopContext)
  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const submitHandler = async () => {
    const url = isLogin
      ? `${backendUrl}/api/user/login`
      : `${backendUrl}/api/user/register`

    const payload = isLogin
      ? { email, password }
      : { name, email, password }

    const res = await axios.post(url, payload)

    if (res.data.success) {
      loginUser(res.data.token)
      navigate("/")
    } else {
      alert(res.data.message)
    }
  }

  return (
    <div className="border-t min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-xs text-center">

        <h2 className="text-lg font-medium mb-6 tracking-wide">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <div className="flex flex-col gap-3 mb-4">
          {!isLogin && (
            <input
              placeholder="Name"
              onChange={e => setName(e.target.value)}
              className="border px-3 py-2 text-sm"
            />
          )}

          <input
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
            className="border px-3 py-2 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
            className="border px-3 py-2 text-sm"
          />
        </div>

        <button
          onClick={submitHandler}
          className="bg-black text-white px-8 py-2 text-xs"
        >
          {isLogin ? "SIGN IN" : "SIGN UP"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="text-xs mt-4 cursor-pointer"
        >
          {isLogin ? "Create account" : "Login here"}
        </p>
      </div>
    </div>
  )
}

export default Login
