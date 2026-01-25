"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error("API Error - Expected array, got:", data);
          setProducts([]);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-bars loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
      
      {products.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>No products found. (Did you run /api/seed?)</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p._id} className="card bg-base-100 shadow-xl border border-base-200">
              <figure className="px-4 pt-4">
                <img 
                  src={p.image || "https://placehold.co/400x300"} 
                  alt={p.name} 
                  className="rounded-xl h-48 w-full object-cover" 
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{p.name}</h2>
                <p className="text-sm opacity-70">{p.desc ? p.desc.substring(0, 50) : "No description"}...</p>
                <div className="card-actions justify-between items-center mt-4">
                  <span className="text-lg font-bold text-primary">${p.price}</span>
                  <Link href={`/products/${p._id}`} className="btn btn-primary btn-sm">
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}