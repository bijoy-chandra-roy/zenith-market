import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const productsCollection = await dbConnect(collections.PRODUCTS);
    const products = await productsCollection.find({}).toArray();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, price, desc, image } = body;

    if (!name || !price) {
      return NextResponse.json({ error: "Name and Price are required" }, { status: 400 });
    }

    const productsCollection = await dbConnect(collections.PRODUCTS);
    
    const result = await productsCollection.insertOne({
      name,
      price: parseFloat(price),
      desc: desc || "",
      image: image || "",
      createdAt: new Date(),
      createdBy: session.user.email,
    });

    return NextResponse.json(
      { message: "Product added successfully", result },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Failed to add product" }, { status: 500 });
  }
}