import React, { useState } from "react";
import { Eye, LockIcon, SMS } from "../../assets/icons";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useAlert } from "../../contexts/alert-context";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../funcs/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface LoginFormProps {
  onSubmit: (email: string, password: string, remember: boolean) => void;
}

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  console.log(login)
  const { show } = useAlert();
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data: any) => {
      console.log(data)
      login(data);
      toast.success("Login was successful!");
      // localStorage.setItem("email", data.data.email);
      // navigate('/dashboard');
    },
    onError: (err: any) => {
      let errorMessage = "Invalid email, phone number or password";
      console.log("Login error:", err);

      if (!err.response) {
        errorMessage = "Network error. Please check your connection and try again.";
      } else if (err.response.data?.message === "Kindly verify your identity") {
        toast.info("Please verify your identity to continue.");
        navigate("/verify-identity")
        return;
      } else if (err.response.status >= 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (err.response.data?.message) {
        errorMessage = err.response.data.message;
      }

      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login error:", err);
    }

  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      email,
      password
    }
    mutation.mutate(payload);
    show("Loging Successful!", "success");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[540px] w-full bg-white rounded-2xl shadow-lg py-15 px-10 space-y-6"
    >
      {/* LOGO */}
      <div className="w-full flex justify-center mb-10">
        <img src="/images/logo-full.png" alt="IRATERS" />
      </div>

      {/* TITLE */}
      <div className="">
        <p className="text-2xl font-quicksand-bold text-primary-2">Log In</p>
        <p className="text-light-text mt-1 text-[12px]">
          Welcome back, please enter your details
        </p>
      </div>

      {/* Email */}
      <div className=" gap-2 flex flex-col">
        <label htmlFor="email" className="block text-gray-700 mb-1">
          Email
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
            <SMS />
          </span>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-2"
            required
          />
        </div>
      </div>

      {/* Password */}
      <div className=" gap-2 flex flex-col">
        <label htmlFor="password" className="block text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
            <LockIcon />
          </span>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create Password"
            className="w-full pl-12 pr-12 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-2"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <Eye /> : <Eye />}
          </button>
        </div>
      </div>

      {/* Remember & Forgot */}
      <div className="flex items-center justify-between">
        <label className="inline-flex items-center">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
          />
          <span className="ml-2 text-light-text text-sm">Remember Me</span>
        </label>
        <NavLink
          to="/auth/forgot-password"
          className="text-primary-2 hover:underline text-sm"
        >
          Forgot Password
        </NavLink>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-primary-2 text-white font-medium rounded-lg py-4 shadow hover:bg-primary hover:cursor-pointer transition"
      >
        Log In
      </button>
    </form>
  );
}
