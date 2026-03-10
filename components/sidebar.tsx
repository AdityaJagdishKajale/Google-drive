"use client"

import { Home, File, Folder, Star, Clock, Trash2, Share2, Settings, Cloud, Activity, Info } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const routes = [
  {
    label: "Dashboard",
    icon: Home,
    href: "/",
  },
  {
    label: "My Files",
    icon: File,
    href: "/files",
  },
  {
    label: "Folders",
    icon: Folder,
    href: "/folders",
  },
  {
    label: "Shared",
    icon: Share2,
    href: "/shared",
  },
  {
    label: "Favorites",
    icon: Star,
    href: "/favorites",
  },
  {
    label: "Recent",
    icon: Clock,
    href: "/recent",
  },
  {
    label: "Activity",
    icon: Activity,
    href: "/activity",
  },
  {
    label: "Trash",
    icon: Trash2,
    href: "/trash",
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="ThinkQuick" className="h-8 w-8" />
          <div className="flex flex-col">
            <span className="font-semibold text-base">ThinkQuick Drive</span>
            <span className="text-xs text-muted-foreground">Secure Cloud Storage</span>
          </div>
        </Link>
      </div>

      <div className="flex-1 overflow-auto px-3 py-4">
        <div className="space-y-1">
          {routes.map((route) => (
            <Link key={route.href} href={route.href}>
              <Button
                variant={pathname === route.href ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  pathname === route.href && "bg-accent text-accent-foreground",
                )}
              >
                <route.icon className="h-5 w-5" />
                {route.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <Link href="/about">
            <Button variant="ghost" className="w-full justify-start gap-3">
              <Info className="h-5 w-5" />
              About Developer
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="ghost" className="w-full justify-start gap-3">
              <Settings className="h-5 w-5" />
              Settings
            </Button>
          </Link>
        </div>
      </div>

      <div className="border-t p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Storage</span>
            <span className="font-medium">4.2 GB / 15 GB</span>
          </div>
          <Progress value={28} className="h-2" />
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            <Cloud className="mr-2 h-4 w-4" />
            Upgrade Storage
          </Button>
        </div>
      </div>
    </div>
  )
}
