import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/userSlice";

export default function Login() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username) return;
    dispatch(login(username));
  }

  return (
    <div className="flex flex-col items-center justify-center w-full py-16">
      <div className="text-center space-y-12 max-w-2xl mx-auto px-6">
        <div className="space-y-6">
          <h2 className="text-6xl sm:text-7xl font-bold text-white leading-tight tracking-tight">
            Welcome to React Quiz!
          </h2>
          <h3 className="text-2xl sm:text-3xl text-gray-300 leading-relaxed font-light">
            Please enter your username to start.
          </h3>
        </div>
        <form onSubmit={handleSubmit} className="pt-8">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="bg-gray-800 text-white rounded-2xl px-6 py-4 text-xl font-semibold w-full max-w-md mx-auto block"
          />
          <button
            className={
              "mt-8 bg-white text-slate-900 rounded-2xl px-12 py-5 text-xl font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/20 border-2 border-transparent hover:border-white/20"
            }
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
