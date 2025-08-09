'use client'

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"
import { toast, Toaster } from "sonner"

interface CreatePostProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const CreatePost = ({ open, onOpenChange }: CreatePostProps) => {
  const [imageUrl, setImageUrl] = useState<string>("")
  const [caption, setCaption] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      //Upload the image to a server 
      const data = {
        imageUrl: imageUrl || "https://images.pexels.com/photos/31861417/pexels-photo-31861417.jpeg",
        caption: caption
      }

      const res = await fetch("/api/user/create-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })

      const result = await res.json()
      if (res.ok) {
        toast.success("Post Created Successfully")
        setCaption("")
        setImageUrl("")
        onOpenChange(false)
      } else {
        toast.error(result.message || "Something went wrong.")
      }
    } catch (error) {
      console.error("Error creating post:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create a Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
 
  <label htmlFor="image-upload" className="cursor-pointer block">
    <div className="w-full h-48 bg-muted flex items-center justify-center rounded-md overflow-hidden">
      {imageUrl ? (
        <img src={imageUrl} alt="Preview" className="object-cover w-full h-full" />
      ) : (
        <span className="text-sm text-gray-500">Click to select an image</span>
      )}
    </div>
  </label>

 
  <Input
    id="image-upload"
    type="file"
    accept="image/*"
    onChange={handleImageChange}
    className="hidden"
  />
         =
          <Textarea
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
        </div>

        <DialogFooter className="mt-4">
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating..." : "Create Post"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default CreatePost
