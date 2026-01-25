"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

export default function CartPage() {
  const { cart, total, removeFromCart, updateQuantity, clearCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!session) {
      alert("Please login to checkout!");
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, total }),
      });

      if (res.ok) {
        alert("Order Placed Successfully!");
        clearCart();
        router.push("/dashboard/user/my-orders");
      } else {
        const data = await res.json();
        alert(data.error || "Checkout failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    // ... (Keep existing empty state) ...
    return (
      <div className="hero min-h-[60vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold">Your Cart is Empty</h1>
            <p className="py-6">Looks like you haven't added anything yet.</p>
            <Link href="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 overflow-x-auto">
           <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle w-12 h-12">
                          <img src={item.image || "https://placehold.co/100"} alt={item.name} />
                        </div>
                      </div>
                      <div className="font-bold">{item.name}</div>
                    </div>
                  </td>
                  <td>${item.price}</td>
                  <td>
                    <div className="join">
                      <button className="btn btn-xs join-item" onClick={() => updateQuantity(item._id, -1)}><FaMinus size={10}/></button>
                      <button className="btn btn-xs join-item pointer-events-none">{item.quantity}</button>
                      <button className="btn btn-xs join-item" onClick={() => updateQuantity(item._id, 1)}><FaPlus size={10}/></button>
                    </div>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={() => removeFromCart(item._id)} className="btn btn-ghost btn-xs text-error">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="w-full lg:w-80">
          <div className="card bg-base-100 shadow-xl border">
            <div className="card-body">
              <h2 className="card-title">Order Summary</h2>
              <div className="flex justify-between py-2 border-b">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <div className="flex justify-between py-4 font-bold text-xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={handleCheckout} 
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? <span className="loading loading-spinner"></span> : "Checkout"}
              </button>

              <button onClick={clearCart} className="btn btn-ghost btn-sm w-full mt-2">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}