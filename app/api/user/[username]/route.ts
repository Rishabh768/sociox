import User from "@/app/models/User";
import { connectDB } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{ params }: { params: Promise<{ username : any } >}) {
const {username}=await params;

  await connectDB();
  try {
    const user = await User.findOne({username:username});
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
