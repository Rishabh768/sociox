import User from "@/app/models/User";
import { connectDB } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const seachParams = req.nextUrl.searchParams;
  const username = seachParams.get("q");

  try {
    await connectDB();
    const users = await User.find({
      username: { $regex: username, $options: "i" },
    });
    return NextResponse.json(users);
  } catch (error) {
    console.log(error);
  }
}

