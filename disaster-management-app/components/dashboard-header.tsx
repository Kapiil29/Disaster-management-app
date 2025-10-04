"use client"

import { Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import Link from "next/link"
import Image from "next/image"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-card-foreground">Suraksha Setu</h2>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative w-10 h-10">
          <Image src="/logo.png" alt="Suraksha Setu Logo" width={40} height={40} className="object-contain" />
        </div>
        <Link href="/settings">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Button>
        </Link>
      </div>
    </header>
  )
}
