"use client";
import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductDetailsPage({ params }) {
  const { id } = use(params);
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
      const fetchProduct = async () => {
        try {
          const res = await fetch(`/api/products/${id}`);
          if (!res.ok) throw new Error("Product not found");
          const data = await res.json();
          setProduct(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      if (id) fetchProduct();
  }, [id]);

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;
  if (error || !product) return <div className="text-center py-20">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border border-base-300">
            <img 
              src={product.image || "https://placehold.co/600x600"} 
              alt={product.name} 
              className="object-cover w-full h-full"
            />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <div className="badge badge-secondary badge-lg">In Stock</div>
          <p className="text-3xl font-bold text-primary">${product.price}</p>
          <p className="py-4 text-lg opacity-80">{product.desc}</p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button 
                onClick={() => {
                    addToCart(product);
                    alert("Added to cart!"); 
                }}
                className="btn btn-primary btn-lg flex-1"
            >
              Add to Cart
            </button>
            <button className="btn btn-outline btn-lg flex-1">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}