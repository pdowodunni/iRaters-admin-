import React, { useState } from "react";
import { SMS } from "../../assets/icons";

interface LoginFormProps {
  onSubmit: (email: string) => void;
}

export default function ForgotPasswordForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email);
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
        <p className="text-2xl font-quicksand-bold text-primary-2">
          Forgot Password
        </p>
        <p className="text-light-text mt-1 text-[12px]">
          No worries, we’ll send you reset instructions.{" "}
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

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-primary-2 text-white font-medium rounded-lg py-4 shadow hover:bg-primary hover:cursor-pointer transition"
      >
        Submit
      </button>
    </form>
  );
}
