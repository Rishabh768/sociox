import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/database";
import Post from "@/app/models/Post";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import Follows from "@/app/models/Follows";
import Like from "@/app/models/Like";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();


      const limit = parseInt(req.nextUrl.searchParams.get("limit") || "10", 10);
      const offset = parseInt(req.nextUrl.searchParams.get("offset") || "0", 10);

    const followees = await Follows.find({ followerId: session.user.id });

    const followeeIds = followees.map((f) => f.followeeId);

    if (followeeIds.length === 0) {
      return NextResponse.json([], { status: 200 }); 
    }

    // 2. Get posts from all followees
    const posts = await Post.find({ userId: { $in: followeeIds } })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit) 
      .populate("userId", "username avatar"); 

    const enhancedPosts = await Promise.all(
    posts.map(async (post) => {
    const isLiked = await Like.exists({ userId: session.user.id, postId: post._id });
    return {
      ...post.toObject(),
      isLiked: !!isLiked
    };
  })
);
    return NextResponse.json(enhancedPosts, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
