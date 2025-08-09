"use client"
import React, { useEffect, useState } from 'react'
import PostCard from './PostCard';
import { IPost } from '@/app/models/Post';
import { useSession } from 'next-auth/react';
const PostContainer = () => {
 const [posts, setPosts] = useState<IPost[]>([]);
 const [offset, setOffset] = useState(0);
 const session = useSession();
 const limit = 10;
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(`/api/posts?offset=${offset}&limit=${limit}`, 
            {
             method:"GET",
             credentials:"include",next:{revalidate:10}
             }); 

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
          const newPosts = await response.json();
          setPosts((prev) => [...prev, ...newPosts]);
          setOffset((prev) => prev + limit);
      
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    }   
    fetchPosts();
   },[]);
 if (posts.length === 0) {
  return(
    <div className="text-center mt-10 min-h-screen flex items-center">
      <p className="text-gray-500">No posts available.</p>
    </div>
  )
 }
  return (
    <div>{posts.map((post:IPost)=>{
        return (
            <PostCard userId={session.data?.user.id} post={post}  key={post._id} />
        )
    })}</div>
        )
}

export default PostContainer