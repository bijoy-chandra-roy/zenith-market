import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    const productsCollection = await dbConnect(collections.PRODUCTS);
    const usersCollection = await dbConnect(collections.USERS);

    const productCount = await productsCollection.countDocuments();
    if (productCount === 0) {
      const dummyProducts = [
        { name: "Premium Watch", price: 120.00, desc: "Luxury timepiece.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80" },
        { name: "Wireless Buds", price: 59.99, desc: "High fidelity audio.", image: "https://images.unsplash.com/photo-1572569028738-411a1963b530?auto=format&fit=crop&w=500&q=80" },
      ];
      await productsCollection.insertMany(dummyProducts);
    }

    const adminExists = await usersCollection.findOne({ email: "admin@user.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("Admin1234", 10);
      await usersCollection.insertOne({
        name: "Super Admin",
        email: "admin@user.com",
        password: hashedPassword,
        role: "admin",
        createdAt: new Date(),
      });
      return NextResponse.json({ message: "Database Seeded! Admin created (admin@user.com / Admin1234)" });
    }

    return NextResponse.json({ message: "Database already seeded." });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}