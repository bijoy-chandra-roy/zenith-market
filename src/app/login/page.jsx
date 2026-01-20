"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaLock, FaEnvelope } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result.error) {
      alert("Invalid credentials! Try demo@user.com / Demo1234");
    } else {
      router.push("/products");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>
        <div className="p-4 mb-4 text-sm text-blue-700 bg-blue-100 rounded-lg">
          <p><strong>Demo Email:</strong> demo@user.com</p>
          <p><strong>Password:</strong> Demo1234</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text">Email</span></label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
              <input type="email" placeholder="email" className="input input-bordered w-full pl-10" 
                value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Password</span></label>
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input type="password" placeholder="password" className="input input-bordered w-full pl-10" 
                value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full">Sign In</button>
        </form>
      </div>
    </div>
  );
}