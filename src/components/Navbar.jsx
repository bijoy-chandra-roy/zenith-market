"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FaShoppingBag, FaUser, FaSignOutAlt, FaSignInAlt } from "react-icons/fa";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl font-bold tracking-tighter">
          ZENITH<span className="text-primary">MARKET</span>
        </Link>
      </div>
      <div className="flex-none gap-4">
        <Link href="/products" className="btn btn-ghost btn-sm">
          Products
        </Link>
        
        {session ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-neutral text-neutral-content rounded-full w-10">
                <span className="text-xs">{session.user.name.charAt(0)}</span>
              </div>
            </div>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li>
                <a className="justify-between">
                  {session.user.name}
                  <span className="badge">New</span>
                </a>
              </li>
              <li><Link href="/dashboard/add">Add Item</Link></li>
              <li><button onClick={() => signOut()}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <Link href="/login" className="btn btn-primary btn-sm gap-2">
            <FaSignInAlt /> Login
          </Link>
        )}
      </div>
    </div>
  );
}