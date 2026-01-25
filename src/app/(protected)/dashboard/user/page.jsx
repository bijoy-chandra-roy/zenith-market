"use client";
import { useSession } from "next-auth/react";

export default function UserProfilePage() {
  const { data: session } = useSession();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
            <div className="flex items-center gap-4 mb-6">
                <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content rounded-full w-16">
                        <span className="text-xl">{session?.user?.name?.charAt(0) || "U"}</span>
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold">{session?.user?.name}</h2>
                    <p className="opacity-70">{session?.user?.email}</p>
                </div>
            </div>
            
            <div className="divider"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                    <label className="label"><span className="label-text">Full Name</span></label>
                    <input type="text" value={session?.user?.name || ""} disabled className="input input-bordered" />
                </div>
                <div className="form-control">
                    <label className="label"><span className="label-text">Email</span></label>
                    <input type="text" value={session?.user?.email || ""} disabled className="input input-bordered" />
                </div>
                <div className="form-control">
                    <label className="label"><span className="label-text">Role</span></label>
                    <input type="text" value={session?.user?.role || "User"} disabled className="input input-bordered capitalize" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}