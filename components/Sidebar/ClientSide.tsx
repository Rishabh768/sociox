"use client"
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { Sidebar, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuButton } from '../ui/sidebar'
import Link from 'next/link'

import { Home, PlusSquare, Power, Search,User } from 'lucide-react'
import { signOut } from 'next-auth/react'
import { Button } from '../ui/button'
import CreatePost from '../Posts/CreatePost'
import SearchUserDialog from '../Users/SearchUserDialog'

const ClientSide = ({username}:{username:string}) => {
   
   const router = useRouter()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const menuItems = [
    {
      title: "Home",
      type: "link",
      url: "/",
      icon: Home,
    },
    {
      title: "Search",
      type: "button",
      action: () => setIsSearchOpen(true),
      icon: Search,
    },
    {
      title: "Create",
      type: "button",
      action: () => setIsCreateOpen(true),
      icon: PlusSquare,
    },
    {
      title: "Profile",
      type: "link",
      url: `/${username}`,
      icon: User,
    },
  ]

  return (
   <>
  <Sidebar>
    <SidebarContent className="flex flex-col justify-between h-full px-4 py-6">
     
      <div className="text-2xl font-semibold tracking-wider pl-4 mb-6">
        Socio<span className="text-primary italic font-bold">X</span>
      </div>

      {/* Sidebar Menu */}
      <SidebarMenu className="flex flex-col items-center gap-4">
        {menuItems.map((item) => (
          <SidebarMenuButton key={item.title} asChild className="w-full">
            {item.type === "link" ? (
              <Link
                href={item.url!}
                className="flex items-center p-4 gap-2 w-full text-md rounded-md"
              >
                <item.icon className="w-7 h-7" />
                <span className="text-md">{item.title}</span>
              </Link>
            ) : (
              <div
                role="button"
                onClick={item.action}
                className="flex items-center p-4 gap-2 w-full text-md rounded-md hover:bg-muted cursor-pointer"
              >
                <item.icon className="w-7 h-7" />
                <span className="text-md">{item.title}</span>
              </div>
            )}
          </SidebarMenuButton>
        ))}
      </SidebarMenu>

      {/* Footer */}
      <SidebarFooter className="text-center mt-auto pt-4 ">
        <Button onClick={() => signOut()}  className="w-full cursor-pointer flex items-center justify-center gap-2">
          Logout
          <Power className="w-5 h-5" />
        </Button>
      </SidebarFooter>
    </SidebarContent>
  </Sidebar>

  {/* Modals */}
  <CreatePost open={isCreateOpen} onOpenChange={setIsCreateOpen} />
  <SearchUserDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
</>

  )
}

export default ClientSide