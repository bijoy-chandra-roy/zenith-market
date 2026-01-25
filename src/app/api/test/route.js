import { NextResponse } from "next/server";
import { MongoClient, ServerApiVersion } from "mongodb";

export async function GET() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return NextResponse.json({ status: "Error", message: "URI missing in .env" }, { status: 500 });
  }

  let client;

  try {
    console.log("1. Starting Connection Attempt...");
    
    client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
      connectTimeoutMS: 5000, 
    });

    console.log("2. Attempting client.connect()...");
    await client.connect();
    
    console.log("3. Connection established! Pinging admin database...");
    await client.db("admin").command({ ping: 1 });
    
    console.log("4. Ping successful.");
    return NextResponse.json({ status: "Success", message: "Connected to MongoDB successfully!" });

  } catch (error) {
    console.error("CONNECTION FAILED:", error);
    
    return NextResponse.json({ 
      status: "Error", 
      message: error.message,
      code: error.code,
      name: error.name,
      stack: error.stack
    }, { status: 500 });

  } finally {
    if (client) {
      await client.close();
      console.log("5. Connection closed.");
    }
  }
}