import React, { useState } from "react";
import axios from "axios";
import "../index.css";

export default function InputForm({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignUp ? "signup" : "login";

    try {
      const res = await axios.post(
        `http://localhost:3000/user/${endpoint}`,
        { email, password },
        { withCredentials: true }
      );

      // console.log("Success:", res.data);
      const token = res.data.token;
      sessionStorage.setItem("token", token);
      setError("");
      alert(`✅ ${isSignUp ? "Signed up successfully!" : "Logged in successfully!"}`);

      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
      <div>


    <form className="space-y-4 " autoComplete="off" onSubmit={handleOnSubmit} >
      <h2 className="text-lg font-bold text-center">
        {isSignUp ? "Sign Up" : "Login"}
      </h2>
      <div className="flex flex-col">
        <label>Email</label>
        <input
          type="email"
          className="border rounded px-3 py-2 focus:ring focus:ring-blue-300"
          value={email}
          autoComplete="none"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col">
        <label>Password</label>
        <input
          type="password"
          className="border rounded px-3 py-2 focus:ring focus:ring-blue-300"
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        {isSignUp ? "Sign Up" : "Login"}
      </button>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      <p
        onClick={() => setIsSignUp((prev) => !prev)}
        className="text-blue-500 cursor-pointer text-sm text-center"
      >
        {isSignUp ? "Already have an account? Login" : "Create new account"}
      </p>
    </form>
    </div>
  );
}




