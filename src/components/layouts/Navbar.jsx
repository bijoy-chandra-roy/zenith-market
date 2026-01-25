"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Logo from "@/components/ui/Logo";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

const Navbar = () => {
  const { data: session } = useSession();
  const { cart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = mounted ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const navOptions = (
    <>
      <li><Link href="/">Home</Link></li>
      <li><Link href="/products">Products</Link></li>
      {session && <li><Link href="/dashboard">Dashboard</Link></li>}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <FaBars className="h-5 w-5" />
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            {navOptions}
          </ul>
        </div>
        <div className="btn btn-ghost px-0 hover:bg-transparent">
            <Logo className="text-xl" />
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">{navOptions}</ul>
      </div>
      <div className="navbar-end space-x-2">
        <ThemeToggle />
        
        <Link href="/cart" className="btn btn-ghost btn-circle relative">
          <FaShoppingCart className="h-5 w-5" />
          {mounted && cartCount > 0 && (
            <span className="badge badge-sm badge-primary indicator-item absolute top-0 right-0">
              {cartCount}
            </span>
          )}
        </Link>

        {session ? (
          <button onClick={() => signOut()} className="btn btn-outline btn-primary px-6">
            Logout
          </button>
        ) : (
          <>
            <Link href="/login" className="btn btn-primary px-6">
              Login
            </Link>
            <Link href="/register" className="btn btn-ghost">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;