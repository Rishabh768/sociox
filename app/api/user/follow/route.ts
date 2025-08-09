import Follows from "@/app/models/Follows";
import User from "@/app/models/User";
import { connectDB } from "@/lib/database";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB(); 

    const body = await req.json();
    const { followeeId, followerId } = body;

    if (!followeeId || !followerId || followeeId === followerId) {
      return NextResponse.json({ error: "Invalid follow request" }, { status: 400 });
    }

    const existingFollow = await Follows.findOne({
      followerId,
      followeeId,
    });

    if (existingFollow) {
      
      await Follows.deleteOne({ _id: existingFollow._id });

      await User.findByIdAndUpdate(followerId, { $inc: { followings: -1 } });
      await User.findByIdAndUpdate(followeeId, { $inc: { followers: -1 } });

      return NextResponse.json({ message: "Unfollowed", following: false });
    } else { 
      await Follows.create({
        followerId,
        followeeId,
      });

      await User.findByIdAndUpdate(followerId, { $inc: { followings: 1 } });
      await User.findByIdAndUpdate(followeeId, { $inc: { followers: 1 } });

      return NextResponse.json({ message: "Followed", following: true });
    }
  } catch (error) {
    console.error("Follow/Unfollow error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
