import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

import { Home, Power, Search, Settings,PlusSquare } from "lucide-react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { Button } from "../ui/button"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/authOptions"

import ClientSide from "./ClientSide"

export default async function AppSidebar() {
  const session=await getServerSession(authOptions)
  const username=session?.user.username;
  
  return <ClientSide username={username!}/>
}
