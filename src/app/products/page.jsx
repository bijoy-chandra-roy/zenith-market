import React from "react";
import Link from "next/link";

const products = [
  { id: 1, name: "Premium Watch", price: 120.00, desc: "Luxury timepiece." },
  { id: 2, name: "Wireless Buds", price: 59.99, desc: "High fidelity audio." },
  { id: 3, name: "Gaming Mouse", price: 45.00, desc: "RGB lighting included." },
  { id: 4, name: "Mechanical Keyboard", price: 89.99, desc: "Blue switches." },
];

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="card bg-base-100 shadow-xl border">
            <div className="card-body">
              <h2 className="card-title">{p.name}</h2>
              <p>{p.desc}</p>
              <div className="card-actions justify-end items-center mt-4">
                <span className="text-lg font-bold mr-auto">${p.price}</span>
                <button className="btn btn-primary btn-sm">View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}