"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UploadDialog } from "@/components/upload-dialog"
import { Upload, File, Folder, Clock, TrendingUp } from "lucide-react"
import { getUser } from "@/lib/auth"
import { getFiles, getRecentFiles, formatFileSize, formatDate } from "@/lib/file-storage"

export default function DashboardPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [files, setFiles] = useState<ReturnType<typeof getFiles>>([])
  const [recentFiles, setRecentFiles] = useState<ReturnType<typeof getRecentFiles>>([])

  const loadFiles = () => {
    setFiles(getFiles())
    setRecentFiles(getRecentFiles(4))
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

  const totalStorage = files.reduce((acc, file) => acc + file.size, 0)
  const storageGB = (totalStorage / (1024 * 1024 * 1024)).toFixed(2)

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground mt-1">Welcome back to ThinkQuick Drive</p>
              </div>
              <UploadDialog onUploadComplete={loadFiles}>
                <Button className="gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Files
                </Button>
              </UploadDialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Files</CardTitle>
                  <File className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{files.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {files.length === 0 ? "Upload your first file" : "files in your drive"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Folders</CardTitle>
                  <Folder className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-xs text-muted-foreground mt-1">Create your first folder</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{storageGB} GB</div>
                  <p className="text-xs text-muted-foreground mt-1">of 15 GB capacity</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{files.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">total uploads</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Uploads</CardTitle>
                  <CardDescription>Your most recently uploaded files</CardDescription>
                </CardHeader>
                <CardContent>
                  {recentFiles.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <File className="h-12 w-12 mx-auto mb-2 opacity-20" />
                      <p className="text-sm">No files uploaded yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {recentFiles.map((file) => (
                        <div key={file.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                              <File className="h-5 w-5 text-accent-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-medium truncate max-w-[200px]">{file.name}</p>
                              <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">{formatDate(file.uploadedAt)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Access</CardTitle>
                  <CardDescription>Frequently accessed folders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Projects", files: 0 },
                      { name: "Documents", files: 0 },
                      { name: "Photos", files: 0 },
                      { name: "Work Files", files: 0 },
                    ].map((folder) => (
                      <div key={folder.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Folder className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{folder.name}</p>
                            <p className="text-xs text-muted-foreground">{folder.files} files</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Open
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
