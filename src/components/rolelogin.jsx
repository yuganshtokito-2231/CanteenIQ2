


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UtensilsCrossed,
  GraduationCap,
  ShieldCheck,
  Clock,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function RoleLogin({ role, description, color }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "Student") {
      navigate("/student/dashboard");
    } else if (role === "Staff") {
      navigate("/staff/dashboard");
    } else if (role === "Admin") {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f6] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2">

        {/* LEFT BRANDING SECTION */}
        <div className="relative bg-[#103c32] text-white p-8 md:p-12 flex flex-col justify-between overflow-hidden">

          {/* Background decorations */}
          <div className="absolute -top-24 -right-20 w-80 h-80 bg-[#2c8065] opacity-30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-orange-500 opacity-20 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg">
                <UtensilsCrossed size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-wide">
                  CanteenIQ
                </h1>
                <p className="text-xs text-green-200 tracking-widest uppercase">
                  Smart Canteen System
                </p>
              </div>
            </div>

            {/* Main heading */}
            <div className="mt-20">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-green-100">
                <Sparkles size={15} className="text-orange-400" />
                Smarter Food Experience
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-7">
                Good Food.
                <br />
                <span className="text-orange-400">
                  Smart Ordering.
                </span>
              </h2>

              <p className="text-green-100/80 mt-6 text-base leading-7 max-w-md">
                Discover your favourite meals, order easily and enjoy a
                faster, smarter campus canteen experience with CanteenIQ.
              </p>
            </div>

            {/* Features */}
            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                  <Clock size={21} className="text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold">Quick & Easy Ordering</h3>
                  <p className="text-sm text-green-100/60">
                    Save time with online food orders
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                  <ShieldCheck size={21} className="text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold">Smart Order Management</h3>
                  <p className="text-sm text-green-100/60">
                    Track and manage your orders easily
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="relative z-10 mt-12 pt-6 border-t border-white/10">
            <p className="text-sm text-green-100/60">
              © 2026 CanteenIQ. Smart Campus Dining.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="p-7 md:p-12 lg:p-16 flex flex-col justify-center">

          {/* Back button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-500 hover:text-[#103c32] transition mb-12 w-fit text-sm font-medium"
          >
            <ArrowLeft size={17} />
            Back to Home
          </button>

          {/* Login heading */}
          <div className="mb-9">

            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
              style={{ backgroundColor: `${color}18`, color: color }}
            >
              <GraduationCap size={29} />
            </div>

            <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
              Welcome to CanteenIQ
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              {role} Login
            </h2>

            <p className="text-gray-500 mt-3 leading-6">
              {description || `Sign in to continue to your ${role.toLowerCase()} dashboard.`}
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-14 px-4 rounded-xl border border-gray-200 bg-gray-50 outline-none transition focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-14 px-4 pr-12 rounded-xl border border-gray-200 bg-gray-50 outline-none transition focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-full h-14 rounded-xl text-white font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
              style={{ backgroundColor: color }}
            >
              Login as {role}
              <ArrowLeft size={18} className="rotate-180" />
            </button>

          </form>

          {/* Bottom information */}
          <div className="mt-9 p-4 rounded-xl bg-[#f5f8f6] border border-gray-100">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={19} className="text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  Secure Login Portal
                </p>
                <p className="text-xs text-gray-500 mt-1 leading-5">
                  Access your personalized CanteenIQ experience.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RoleLogin;