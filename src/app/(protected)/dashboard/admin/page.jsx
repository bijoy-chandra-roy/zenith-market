import Link from "next/link";
import { FaPlus, FaBox } from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Add Product */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body items-center text-center">
            <FaPlus className="text-4xl text-primary mb-2" />
            <h2 className="card-title">Add New Product</h2>
            <p className="text-sm opacity-70">Create a new item listing in the store.</p>
            <div className="card-actions mt-4">
              <Link href="/dashboard/admin/add-product" className="btn btn-primary">
                Add Item
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2: View Orders (Placeholder for future) */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body items-center text-center">
            <FaBox className="text-4xl text-secondary mb-2" />
            <h2 className="card-title">Manage Orders</h2>
            <p className="text-sm opacity-70">View and manage customer orders.</p>
            <div className="card-actions mt-4">
              <button className="btn btn-outline" disabled>Coming Soon</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}