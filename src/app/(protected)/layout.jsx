"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { FaUser, FaBox, FaSignOutAlt, FaHome, FaBars, FaPlus } from "react-icons/fa";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Navbar from "@/components/layouts/Navbar";

export default function ProtectedLayout({ children }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const baseMenuItems = [
    { name: "Dashboard", href: "/dashboard", icon: <FaHome /> },
    { name: "My Orders", href: "/dashboard/user/my-orders", icon: <FaBox /> },
    { name: "Profile", href: "/dashboard/user", icon: <FaUser /> },
  ];

  const menuItems = session?.user?.role === "admin" 
    ? [...baseMenuItems, { name: "Add Item", href: "/dashboard/admin/add-product", icon: <FaPlus /> }]
    : baseMenuItems;

  return (
    <div className="h-screen flex flex-col bg-base-200 overflow-hidden">
      
      <div className="flex-none z-50">
        <Navbar />
      </div>

      <div className="drawer lg:drawer-open flex-1 overflow-hidden">
        <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />
        
        <div className="drawer-content flex flex-col h-full overflow-y-auto">
          
          <div className="lg:hidden bg-base-100 p-2 shadow-sm flex items-center gap-2 sticky top-0 z-40">
            <label htmlFor="dashboard-drawer" className="btn btn-ghost btn-square btn-sm">
              <FaBars className="text-lg" />
            </label>
            <span className="font-semibold text-sm">Dashboard Menu</span>
          </div>

          <main className="p-6 flex-1">
            {children}
          </main>
        </div> 

        <div className="drawer-side z-50 lg:z-0 h-full">
          <label htmlFor="dashboard-drawer" aria-label="close sidebar" className="drawer-overlay"></label> 
          
          <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content border-r border-base-300 flex flex-col">
            
            <div className="mb-6 px-2 mt-2">
              <div className="flex items-center gap-3 p-3 bg-base-200 rounded-xl">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-10">
                    <span className="text-xl font-bold">{session?.user?.name?.charAt(0) || "U"}</span>
                  </div>
                </div>
                <div className="overflow-hidden">
                  <p className="font-bold text-sm truncate">{session?.user?.name || "User"}</p>
                  <p className="text-xs opacity-70 truncate">{session?.user?.email}</p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className={`${pathname === item.href ? "active font-bold" : ""} py-3`}
                  >
                    {item.icon} {item.name}
                  </Link>
                </li>
              ))}
            </div>

            <div className="mt-auto pt-4 border-t border-base-200 space-y-3">
               <div className="flex justify-between items-center px-4 bg-base-200 rounded-lg p-2">
                  <span className="text-sm font-medium">Dark Mode</span>
                  <ThemeToggle />
               </div>
               <button 
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="btn btn-error btn-outline btn-sm w-full"
               >
                 <FaSignOutAlt /> Logout
               </button>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
}