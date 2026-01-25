"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link"; // <--- Import this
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
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 space-y-6 bg-base-100 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-base-content">Login</h2>
        
        <div role="alert" className="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <div>
            <p className="text-xs"><strong>Demo Email:</strong> demo@user.com</p>
            <p className="text-xs"><strong>Password:</strong> Demo1234</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text">Email</span></label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-base-content/50" />
              <input 
                type="email" 
                placeholder="email" 
                className="input input-bordered w-full pl-10" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
          </div>
          <div className="form-control">
            <label className="label"><span className="label-text">Password</span></label>
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-base-content/50" />
              <input 
                type="password" 
                placeholder="password" 
                className="input input-bordered w-full pl-10" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full">Sign In</button>
        </form>

        <p className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/register" className="link link-primary">
            Register here
          </Link>
        </p>
        
      </div>
    </div>
  );
}