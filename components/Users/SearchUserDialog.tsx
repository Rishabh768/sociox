'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import FollowButton from './FollowButton';

interface User {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
}

interface SearchUserDialogProps {
  open: boolean;
  onOpenChange: (open:boolean) => void;
}

export default function SearchUserDialog({ open, onOpenChange }: SearchUserDialogProps) {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.length > 1) {
        fetchUsers(query);
      } else {
        setUsers([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const fetchUsers = async (q: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/user?q=${q}`);
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to search users:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Search Users</DialogTitle>
        </DialogHeader>
        <Input
          placeholder="Search by username "
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <ScrollArea className="h-60 mt-4">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="w-full h-10 rounded-md" />
              <Skeleton className="w-full h-10 rounded-md" />
              <Skeleton className="w-full h-10 rounded-md" />
            </div>
          ) : (
            <>
              {users.length > 0 ? (
                users.map((user) => (
                  <div
                    key={user._id}
                    className="flex justify-between items-center gap-3 p-2 hover:bg-muted rounded-md "
                  >
                    <div className='flex cursor-pointer items-center gap-2'>
                    <img
                      src={user.avatar || '/placeholder.png'}
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium">{user.username}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    </div>
                    <FollowButton followeeId={user._id} />
                  </div>
                ))
              ) : query.length > 1 ? (
                <p className="text-sm text-muted-foreground">No users found.</p>
              ) : null}
            </>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
