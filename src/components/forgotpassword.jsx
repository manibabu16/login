import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/auth";

// ─── Shared Input ─────────────────────────────────────────────────────────────
const Input = ({ type = "text", placeholder, value, onChange, required, disabled }) => (
  <input
    type={type}
    placeholder={placeholder}
    className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition disabled:bg-gray-50 disabled:text-gray-400"
    value={value}
    onChange={onChange}
    required={required}
    disabled={disabled}
  />
);

// ─── STEP 1 — Enter Email ─────────────────────────────────────────────────────
const ForgotPasswordRequest = ({ onNext, onBack }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/forgot-password`, { email });
      onNext(email); // pass email to next step
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 transition"
      >
        ← Back to Sign in
      </button>

      {/* Icon */}
      <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center">
        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800">Forgot Password?</h2>
        <p className="text-gray-400 text-sm mt-1">
          No worries! Enter your email and we'll send you a reset code.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition disabled:opacity-60 disabled:cursor-not-allowed font-medium"
        >
          {loading ? "Sending code…" : "Send Reset Code"}
        </button>
      </form>
    </div>
  );
};

// ─── STEP 2 — OTP Verification ────────────────────────────────────────────────
const OTPVerification = ({ email, onNext, onBack }) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const inputRefs = useRef([]);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto-advance
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newOtp = [...otp];
    pasted.split("").forEach((char, i) => { newOtp[i] = char; });
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await axios.post(`${API_BASE}/forgot-password`, { email });
      setCountdown(60);
      setError("");
    } catch (err) {
      setError("Failed to resend code. Please try again.");
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the full 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/verify-otp`, { email, otp: code });
      onNext(code); // pass verified OTP to next step
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired code.");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const maskedEmail = email.replace(/(.{2})(.*)(@.*)/, (_, a, b, c) => a + "*".repeat(b.length) + c);

  return (
    <div className="space-y-5">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 transition"
      >
        ← Back
      </button>

      {/* Icon */}
      <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center">
        <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800">Check your email</h2>
        <p className="text-gray-400 text-sm mt-1">
          We sent a 6-digit code to <span className="font-medium text-gray-600">{maskedEmail}</span>
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* OTP Boxes */}
        <div className="flex gap-2 justify-between" onPaste={handlePaste}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-lg focus:outline-none transition
                ${digit ? "border-blue-400 bg-blue-50 text-blue-600" : "border-gray-200 bg-gray-50"}
                focus:border-blue-500 focus:bg-white`}
            />
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition disabled:opacity-60 disabled:cursor-not-allowed font-medium"
        >
          {loading ? "Verifying…" : "Verify Code"}
        </button>
      </form>

      {/* Resend */}
      <p className="text-center text-sm text-gray-500">
        Didn't receive the code?{" "}
        {countdown > 0 ? (
          <span className="text-gray-400">Resend in {countdown}s</span>
        ) : (
          <button
            onClick={handleResend}
            disabled={resending}
            className="text-blue-500 hover:underline font-medium disabled:opacity-50"
          >
            {resending ? "Sending…" : "Resend"}
          </button>
        )}
      </p>
    </div>
  );
};

// ─── STEP 3 — Reset Password ──────────────────────────────────────────────────
const ResetPassword = ({ email, otp, onSuccess }) => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  // Password strength
  const getStrength = (p) => {
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };
  const strength = getStrength(password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/reset-password`, { email, otp, newPassword: password });
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="text-center space-y-5 py-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Password Reset!</h2>
          <p className="text-gray-500 text-sm mt-1">Your password has been successfully updated.</p>
        </div>
        <button
          onClick={onSuccess}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition font-medium"
        >
          Back to Sign in
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Icon */}
      <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center">
        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800">Set New Password</h2>
        <p className="text-gray-400 text-sm mt-1">
          Create a strong password for your account.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <Input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {/* Strength bar */}
          {password && (
            <div className="space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      i <= strength ? strengthColor : "bg-gray-200"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-xs font-medium ${
                strength <= 1 ? "text-red-400" : strength === 2 ? "text-yellow-500" : strength === 3 ? "text-blue-500" : "text-green-500"
              }`}>
                {strengthLabel}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <Input
            type="password"
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          {confirm && (
            <p className={`text-xs font-medium ${password === confirm ? "text-green-500" : "text-red-400"}`}>
              {password === confirm ? "✓ Passwords match" : "✗ Passwords do not match"}
            </p>
          )}
        </div>

        {/* Requirements */}
        <div className="bg-gray-50 rounded-lg p-3 space-y-1">
          {[
            { label: "At least 8 characters", met: password.length >= 8 },
            { label: "One uppercase letter", met: /[A-Z]/.test(password) },
            { label: "One number", met: /[0-9]/.test(password) },
            { label: "One special character", met: /[^A-Za-z0-9]/.test(password) },
          ].map(({ label, met }) => (
            <p key={label} className={`text-xs flex items-center gap-2 ${met ? "text-green-500" : "text-gray-400"}`}>
              <span>{met ? "✓" : "○"}</span> {label}
            </p>
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition disabled:opacity-60 disabled:cursor-not-allowed font-medium"
        >
          {loading ? "Resetting…" : "Reset Password"}
        </button>
      </form>
    </div>
  );
};

// ─── ROOT: ForgotPassword Flow ────────────────────────────────────────────────
export default function ForgotPassword({ onBack }) {
  const [step, setStep] = useState(1); // 1 | 2 | 3
  const [email, setEmail] = useState("");
  const [verifiedOtp, setVerifiedOtp] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-md w-full max-w-md">
        {/* Step indicators */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                ${step >= s ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-400"}`}>
                {step > s ? "✓" : s}
              </div>
              {s < 3 && <div className={`flex-1 h-0.5 transition-all ${step > s ? "bg-blue-500" : "bg-gray-200"}`} />}
            </React.Fragment>
          ))}
        </div>

        {step === 1 && (
          <ForgotPasswordRequest
            onNext={(e) => { setEmail(e); setStep(2); }}
            onBack={onBack}
          />
        )}
        {step === 2 && (
          <OTPVerification
            email={email}
            onNext={(code) => { setVerifiedOtp(code); setStep(3); }}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <ResetPassword
            email={email}
            otp={verifiedOtp}
            onSuccess={onBack}
          />
        )}
      </div>
    </div>
  );
}
