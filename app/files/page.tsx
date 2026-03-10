"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { FileCard } from "@/components/file-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadDialog } from "@/components/upload-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Upload, LayoutGrid, List, SortAsc, FileIcon, Search } from "lucide-react"
import { getUser } from "@/lib/auth"
import { getFiles } from "@/lib/file-storage"

export default function FilesPage() {
  const router = useRouter()
  const [files, setFiles] = useState<ReturnType<typeof getFiles>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"name" | "date" | "size">("date")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  const loadFiles = () => {
    setFiles(getFiles())
  }

  useEffect(() => {
    const user = getUser()
    if (!user) {
      router.push("/login")
    } else {
      setIsLoading(false)
      loadFiles()
    }
  }, [router])

  const filteredFiles = files
    .filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "size") return b.size - a.size
      return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    })

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-2 text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">My Files</h1>
                <p className="text-muted-foreground mt-1">All your uploaded files in one place</p>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <SortAsc className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setSortBy("name")}>Sort by Name</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("date")}>Sort by Date</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("size")}>Sort by Size</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      {viewMode === "grid" ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setViewMode("grid")}>
                      <LayoutGrid className="mr-2 h-4 w-4" />
                      Grid View
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setViewMode("list")}>
                      <List className="mr-2 h-4 w-4" />
                      List View
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <UploadDialog onUploadComplete={loadFiles}>
                  <Button className="gap-2">
                    <Upload className="h-4 w-4" />
                    Upload Files
                  </Button>
                </UploadDialog>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search files by name..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredFiles.length === 0 ? (
              <div className="text-center py-16">
                <FileIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-20" />
                <h3 className="text-lg font-medium mb-2">{searchQuery ? "No files found" : "No files yet"}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery ? "Try a different search term" : "Upload your first file to get started"}
                </p>
                {!searchQuery && (
                  <UploadDialog onUploadComplete={loadFiles}>
                    <Button className="gap-2">
                      <Upload className="h-4 w-4" />
                      Upload Files
                    </Button>
                  </UploadDialog>
                )}
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredFiles.map((file) => (
                  <FileCard key={file.id} file={file} onUpdate={loadFiles} />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {filteredFiles.map((file) => (
                  <FileCard key={file.id} file={file} onUpdate={loadFiles} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
