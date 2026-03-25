import React, { useState } from "react";
import axios from "axios";
import logo from "../assets/logo.svg";
import ForgotPassword from "./forgotpassword.jsx";

const API_BASE = "http://localhost:5000/api/auth";

// ─── Shared Input Component ───────────────────────────────────────────────────
const Input = ({ type, placeholder, value, onChange, required }) => (
  <input
    type={type}
    placeholder={placeholder}
    className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    value={value}
    onChange={onChange}
    required={required}
  />
);

// ─── Shared Google Button ─────────────────────────────────────────────────────
const GoogleButton = ({ label }) => (
  <button
    type="button"
    className="w-full border mt-4 p-3 rounded-md flex justify-center items-center gap-2 cursor-pointer hover:bg-gray-50 border-gray-300 transition"
  >
    <img
      src="https://www.svgrepo.com/show/475656/google-color.svg"
      className="w-5"
      alt="Google"
    />
    {label}
  </button>
);

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const Login = ({ onSwitch, onLoginSuccess, onForgot }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/login`, { email, password });

      // Save token — swap for httpOnly cookie in production
      localStorage.setItem("token", res.data.token);

      // ✅ FIX: removed alert() — call parent callback instead
      onLoginSuccess(res.data.user);
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="mb-8">
        <p className="text-gray-400 text-sm mb-1">Please enter your details</p>
        <h2 className="text-3xl font-bold">Welcome Back</h2>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" /> Remember for 30 days
          </label>
<button
  type="button"
  onClick={onForgot}
  className="text-blue-500 hover:underline"
>
  Forgot password?
</button>
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <GoogleButton label="Sign in with Google" />

      <p className="text-center text-sm mt-2">
        Don't have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-blue-500 hover:underline font-medium"
        >
          Sign up
        </button>
      </p>
    </div>
  );
};

// ─── SIGNUP ───────────────────────────────────────────────────────────────────
const Signup = ({ onSwitch }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE}/register`, { name, email, password });
      setSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message || "Signup failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center space-y-4 py-8">
        <div className="text-5xl">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800">Account Created!</h2>
        <p className="text-gray-500 text-sm">Welcome! You can now sign in.</p>
        <button
          onClick={onSwitch}
          className="text-blue-500 hover:underline text-sm font-medium"
        >
          Go to Sign in →
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="mb-8">
        <p className="text-gray-400 text-sm mb-1">Create your account</p>
        <h2 className="text-3xl font-bold">Get Started</h2>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Password (min. 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Confirm password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        {confirm && (
          <p
            className={`text-xs font-medium ${
              password === confirm ? "text-green-500" : "text-red-400"
            }`}
          >
            {password === confirm
              ? "✓ Passwords match"
              : "✗ Passwords do not match"}
          </p>
        )}

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <GoogleButton label="Sign up with Google" />

      <p className="text-center text-sm mt-2">
        Already have an account?{" "}
        <button
          onClick={onSwitch}
          className="text-blue-500 hover:underline font-medium"
        >
          Sign in
        </button>
      </p>
    </div>
  );
};

// ─── DASHBOARD (shown after login) ───────────────────────────────────────────
const Dashboard = ({ user, onLogout }) => (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-md text-center space-y-4">
      <div className="text-5xl">👋</div>
      <h2 className="text-2xl font-bold text-gray-800">
        Welcome, {user.name}!
      </h2>
      <p className="text-gray-500 text-sm">{user.email}</p>
      <button
        onClick={onLogout}
        className="mt-4 w-full border border-red-300 text-red-500 p-3 rounded-md hover:bg-red-50 transition"
      >
        Sign out
      </button>
    </div>
  </div>
);

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function AuthPage() {
  const [view, setView] = useState("login");

  // ✅ FIX: track logged-in user in state instead of alert()
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setCurrentUser(null);
  };

  // Show dashboard after login
  if (currentUser) {
    return <Dashboard user={currentUser} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {/* Logo */}
      <div className="absolute top-6 left-6">
        <img src={logo} className="w-32" alt="InsideBox Logo" />
      </div>

      <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-md transition-all">
        {view === "login" && (
          <Login
            onSwitch={() => setView("signup")}
            onLoginSuccess={setCurrentUser}
            onForgot={() => setView("forgot")} // ✅ THIS WAS MISSING
          />
        )}

        {view === "signup" && <Signup onSwitch={() => setView("login")} />}

        {view === "forgot" && (
          <ForgotPassword onBack={() => setView("login")} />
        )}
      </div>
    </div>
  );
}
