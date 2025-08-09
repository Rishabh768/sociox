import { NextRequest, NextResponse } from "next/server";
import User from "@/app/models/User";
import { connectDB } from "@/lib/database";

export async function POST(request: NextRequest) {
  const data = await request.json();
  
  try {
  
    await connectDB();

    const existingUser = await User.findOne({
      email: data.email,
    });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already registered" },
        { status: 400 }
      );
    }
    const newUser = await User.create(data);
    if (newUser) {
      return NextResponse.json({ message: "User registration success." });
    }

  } catch (error: any) {
   console.log(error);
    return NextResponse.json(
      { message: "User registration failed.", error: error.message },
      { status: 500 }
    );
  }
}
