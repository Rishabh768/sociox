import Post from "@/app/models/Post";
import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/database";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);
  
  if (!session)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();
    const posts = await Post.find({ userId: session?.user?.id });
    console.log("User Posts", posts);
    return NextResponse.json(posts, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Error Fetching Posts", error: error },
      { status: 500 }
    );
  }
}
