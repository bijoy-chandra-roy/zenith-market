"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    desc: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowToast(true);
        setFormData({ name: "", price: "", desc: "", image: "" });
        setTimeout(() => setShowToast(false), 3000);
      } else {
        alert("Failed to add product");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Add New Product</h1>

      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="form-control">
              <label className="label"><span className="label-text">Product Name</span></label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Mechanical Keyboard" 
                className="input input-bordered" 
                required 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text">Price ($)</span></label>
                <input 
                  type="number" 
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="99.99" 
                  step="0.01"
                  className="input input-bordered" 
                  required 
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text">Image URL</span></label>
                <input 
                  type="url" 
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://..." 
                  className="input input-bordered" 
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text">Description</span></label>
              <textarea 
                name="desc"
                value={formData.desc}
                onChange={handleChange}
                className="textarea textarea-bordered h-24" 
                placeholder="Product details..."
              ></textarea>
            </div>

            <div className="form-control mt-6">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? <span className="loading loading-spinner"></span> : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showToast && (
        <div className="toast toast-end">
          <div className="alert alert-success text-white">
            <span>Product added successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
}