import { NextRequest, NextResponse } from "next/server";

import Follows from "@/app/models/Follows";
import { connectDB } from "@/lib/database";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { followerId, followeeId } = body;
  await connectDB();
  try {
    const response = await Follows.findOne({ followerId, followeeId });
    return NextResponse.json({
      following: !!response, 
    });
  } catch (error) {
    console.log(error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
