import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import Image from 'next/image'
import {Send,CircleDashed,Ellipsis} from 'lucide-react'
import DialogBtn from '../Dialog'
import LikeButton from './LikeButton'


const PostCard = ({post,userId}:any) => {

  return (
    <div className="w-[450px]  border-b-2 mb-8 pb-3 shadow-sm">
        <div className='flex justify-between'>
      <div className="flex items-center gap-3 mb-4">
        <Avatar>
          <AvatarImage src="" alt="profile" />
          <AvatarFallback>RC</AvatarFallback>
        </Avatar>
        <h2 className="text-lg font-semibold">{post?.userId?.username}</h2>
       </div>
       <div className=''>
        <DialogBtn id={post?.userId?._id}>
         <Ellipsis/>
        </DialogBtn>
       </div>
      </div>

      <div className="relative h-[550px]  border w-full  rounded-sm overflow-hidden">
        <img
          src={post?.imageUrl}
          alt="Post Image"
         
         className="object-contain"
        />
      </div>
      <div className='flex gap-3 mt-2'>
        <LikeButton userId={userId} isLikedInitial={post?.isLiked} postId={post?._id}/>
        <CircleDashed/>
        <Send/>
      </div>
      <p className='mt-2'>{post?.likes} Likes</p>
      <div className='mt-1'>
        {post?.caption}
      </div>
    </div>
  )
}

export default PostCard
