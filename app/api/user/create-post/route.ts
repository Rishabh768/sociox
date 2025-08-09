import Post from "@/app/models/Post";
import User from "@/app/models/User";
import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/database";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const session = await getServerSession(authOptions);

    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload = await req.json();
    await connectDB();
    //Upload the image to cloundinary
    const post = {
      userId: session.user.id,
      imageUrl: payload.imageUrl,
      caption: payload.caption,
    };

    const response = await Post.create(post);
    const update = await User.findByIdAndUpdate(session.user.id, {
      $inc: { postCount: 1 },
    });
    console.log(update);
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed to create Post", details: error },
      { status: 500 }
    );
  }
}
