"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders");
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <div className="p-10 text-center"><span className="loading loading-dots loading-lg"></span></div>;

  if (orders.length === 0) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold mb-4">No Orders Yet</h2>
        <Link href="/products" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Orders</h1>
      
      <div className="overflow-x-auto bg-base-100 rounded-xl shadow-xl">
        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="font-mono text-xs opacity-50">{order._id}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                    <div className="flex flex-col text-xs">
                        {order.items.map(i => (
                            <span key={i.name}>• {i.name} (x{i.quantity})</span>
                        ))}
                    </div>
                </td>
                <td className="font-bold">${order.total.toFixed(2)}</td>
                <td>
                  <span className="badge badge-warning">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}