import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, KeyRound, Instagram, Facebook, Twitter, Phone } from "lucide-react";
import toast, { Toaster } from "react-hot-toast"; // ✅ Toast import

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(300); // 5 mins
  const navigate = useNavigate();

  useEffect(() => {
    let countdown;
    if (otpSent && timer > 0) {
      countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      clearInterval(countdown);
      toast.error("OTP expired! Please login again.", {
        style: { background: "#1e1e1e", color: "#fff" },
      });
      setTimeout(() => window.location.reload(), 1500);
    }
    return () => clearInterval(countdown);
  }, [otpSent, timer]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@carway.com" && password === "admin123") {
      setOtpSent(true);
      setTimer(300);
      toast.success("OTP sent to your registered email/phone!", {
        style: { background: "#1e1e1e", color: "#fff" },
      });
    } else {
      toast.error("Wrong credentials! Use admin@carway.com / admin123", {
        style: { background: "#1e1e1e", color: "#fff" },
      });
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      toast.success("Verified successfully! Redirecting...", {
        style: { background: "#1e1e1e", color: "#fff" },
      });
      setTimeout(() => navigate("/dashboard"), 1500);
    } else {
      toast.error("Invalid OTP! Try again.", {
        style: { background: "#1e1e1e", color: "#fff" },
      });
    }
  };

  // Shared animation timing for all motion elements
  const sharedAnim = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: "easeOut" },
  };

  return (
    <div className="w-full h-screen bg-[#21292B] flex overflow-hidden relative">
      <Toaster position="top-right" reverseOrder={false} />

      {/* Logo top-left (fade-in and stays) */}
      <motion.div
        {...sharedAnim}
        className="absolute top-6 left-8 z-50"
      >
        <img
          src="../assets/logo.png"
          alt="CarWay Logo"
          className="w-30 h-14 object-contain"
        />
      </motion.div>

      {/* LEFT SIDE — IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden bg-[#21292B]"
      >
        <motion.img
          src="../assets/Sorento.png"
          alt="CarWay Empire"
          className="object-contain w-[95%] h-[95%] mx-auto drop-shadow-2xl"
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Text + Socials */}
        <motion.div
          {...sharedAnim}
          className="absolute bottom-6 left-10 text-white z-20"
        >
          <h1 className="text-2xl font-extrabold tracking-tight drop-shadow-lg mb-1">
            SteveAuto Group
          </h1>
          <p className="text-[15px] font-light opacity-90 mb-4">
            Empire Control Center fuck fuck fuck fuk fuc k
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            <a href="#" className="border border-white/60 p-2 rounded-full hover:bg-white/10 transition">
              <Instagram size={16} />
            </a>
            <a href="#" className="border border-white/60 p-2 rounded-full hover:bg-white/10 transition">
              <Facebook size={16} />
            </a>
            <a href="#" className="border border-white/60 p-2 rounded-full hover:bg-white/10 transition">
              <Twitter size={16} />
            </a>
            <a href="#" className="border border-white/60 p-2 rounded-full hover:bg-white/10 transition">
              <Phone size={16} />
            </a>
          </div>

          <div className="mt-4 w-28 h-[2px] bg-gradient-to-r from-white/90 to-transparent rounded-full" />
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE — FORM */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col justify-center w-full lg:w-1/2 px-8 md:px-16 bg-[#21292B]"
      >
        <div className="max-w-md mx-auto w-full">
          <div className="text-center mb-12">
            <motion.h2
              {...sharedAnim}
              className="text-4xl font-extrabold text-white tracking-tight"
            >
              {otpSent ? "Verify OTP" : "Welcome Back"}
            </motion.h2>
            <motion.p
              {...sharedAnim}
              className="text-gray-400 mt-3"
            >
              {otpSent ? "Enter the OTP sent to your email/phone" : "Access your admin panel"}
            </motion.p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleLogin} className="space-y-10">
              {/* Email */}
              <motion.div {...sharedAnim} className="relative">
                <label className="text-sm uppercase text-gray-400 tracking-widest font-bold">
                  Email
                </label>
                <div className="flex items-center border-b border-gray-600 mt-3">
                  <Mail className="text-gray-400 mr-3" size={20} />
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-white outline-none py-2 text-lg placeholder-gray-500"
                    placeholder="admin@carway.com"
                    required
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div {...sharedAnim} className="relative">
                <label className="text-sm uppercase text-gray-400 tracking-widest font-bold">
                  Password
                </label>
                <div className="flex items-center border-b border-gray-600 mt-3">
                  <Lock className="text-gray-400 mr-3" size={20} />
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-white outline-none py-2 text-lg placeholder-gray-500 pr-10"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-2 text-gray-400 hover:text-white transition"
                  >
                    {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </motion.div>

              {/* Login Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-4 rounded-full bg-white text-[#21292B] font-extrabold tracking-wider uppercase shadow-xl hover:shadow-white/30 transition-all duration-300"
              >
                Enter Empire
              </motion.button>
            </form>
          ) : (
            // OTP verification form
            <form onSubmit={handleVerifyOtp} className="space-y-10">
              <motion.div {...sharedAnim} className="relative">
                <label className="text-sm uppercase text-gray-400 tracking-widest font-bold">
                  OTP Verification
                </label>
                <div className="flex items-center border-b border-gray-600 mt-3">
                  <KeyRound className="text-gray-400 mr-3" size={20} />
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-transparent text-white outline-none py-2 text-lg placeholder-gray-500 pr-10"
                    placeholder="Enter 6-digit OTP"
                    maxLength="6"
                    required
                  />
                  <span className="absolute right-2 text-gray-400 text-sm">
                    {timer}s
                  </span>
                </div>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-4 rounded-full bg-white text-[#21292B] font-extrabold tracking-wider uppercase shadow-xl hover:shadow-white/30 transition-all duration-300"
              >
                Verify & Continue
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
