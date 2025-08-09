'use client';

import { Heart } from 'lucide-react';
import { useState } from 'react';

const LikeButton = ({ userId, postId, isLikedInitial = false }: {
  userId: string;
  postId: string;
  isLikedInitial: boolean;
}) => {

  const [isLiked, setIsLiked] = useState(isLikedInitial);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
      if (loading) return; 
      setLoading(true);
    try {
      const res = await fetch('/api/posts/like', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, postId }),
      });

      const data = await res.json();
      setIsLiked(data.liked);
    } catch (err) {
     console.error('Error liking post:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Heart
      className="cursor-pointer w-8 h-8"
      fill={isLiked ? 'red':''}
      stroke={isLiked ? 'red' : 'currentColor'}
      onClick={handleLike}
    />
  );
};

export default LikeButton;
