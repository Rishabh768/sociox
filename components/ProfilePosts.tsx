"use client";
import { IPost } from "@/app/models/Post";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const ProfilePosts = () => {
  const [posts, setPosts] = useState<IPost[] | null>([]);
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/user/posts");
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }
        const data = await res.json();

        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchPosts();
  }, []);

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center mt-10">
        <p className="text-gray-500">No posts available.</p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full flex flex-col items-center">
        <div className="w-10 h-0.5 bg-primary mb-1" />
        <p className="text-center font-semibold ">Posts</p>
      </div>

      <section>
        <div className="grid mt-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {posts?.map((i: any) => (
            <div key={i} className="aspect-[2/3]  rounded overflow-hidden">
              <Link href={i._id}>
                <img
                  src={i.imageUrl}
                  alt="post image"
                  className="object-cover"
                />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ProfilePosts;
