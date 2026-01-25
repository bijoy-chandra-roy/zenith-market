import { NextResponse } from "next/server";
import { dbConnect, collections } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { items } = await request.json();
    
    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const productsCollection = await dbConnect(collections.PRODUCTS);
    
    const productIds = items
      .filter(item => ObjectId.isValid(item._id))
      .map(item => new ObjectId(item._id));

    const dbProducts = await productsCollection.find({ 
      _id: { $in: productIds } 
    }).toArray();

    let calculatedTotal = 0;
    const verifiedItems = items.map(cartItem => {
      const dbProduct = dbProducts.find(p => p._id.toString() === cartItem._id);
      if (!dbProduct) return null;
      
      const quantity = cartItem.quantity || 1;
      calculatedTotal += dbProduct.price * quantity;

      return {
        productId: dbProduct._id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: quantity,
        image: dbProduct.image
      };
    }).filter(Boolean);

    if (verifiedItems.length === 0) {
       return NextResponse.json({ error: "Invalid items in cart" }, { status: 400 });
    }

    const ordersCollection = await dbConnect("orders");

    const newOrder = {
      userEmail: session.user.email,
      userId: session.user.id, 
      items: verifiedItems,
      total: parseFloat(calculatedTotal.toFixed(2)),
      status: "Processing",
      createdAt: new Date(),
    };

    const result = await ordersCollection.insertOne(newOrder);

    return NextResponse.json(
      { message: "Order placed successfully", orderId: result.insertedId },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ordersCollection = await dbConnect("orders");

    const orders = await ordersCollection
      .find({ userEmail: session.user.email })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(orders);

  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}