import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { FolderCard } from "@/components/folder-card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FolderPlus, SortAsc } from "lucide-react"

export default function FoldersPage() {
  const folders = [
    { name: "Projects", fileCount: 156, date: "Dec 12, 2024", href: "/folders/projects" },
    { name: "Documents", fileCount: 432, date: "Dec 10, 2024", href: "/folders/documents", favorite: true },
    { name: "Photos", fileCount: 289, date: "Dec 8, 2024", href: "/folders/photos" },
    { name: "Work Files", fileCount: 124, date: "Dec 5, 2024", href: "/folders/work" },
    { name: "Personal", fileCount: 87, date: "Dec 3, 2024", href: "/folders/personal" },
    { name: "Archive", fileCount: 213, date: "Nov 28, 2024", href: "/folders/archive" },
  ]

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Folders</h1>
                <p className="text-muted-foreground mt-1">Organize your files with folders</p>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <SortAsc className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Sort by Name</DropdownMenuItem>
                    <DropdownMenuItem>Sort by Date</DropdownMenuItem>
                    <DropdownMenuItem>Sort by File Count</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button className="gap-2">
                  <FolderPlus className="h-4 w-4" />
                  New Folder
                </Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {folders.map((folder) => (
                <FolderCard key={folder.name} {...folder} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
