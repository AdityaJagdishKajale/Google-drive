"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { FileCard } from "@/components/file-card"
import { Clock } from "lucide-react"
import { getUser } from "@/lib/auth"
import { getRecentFiles } from "@/lib/file-storage"

export default function RecentPage() {
  const router = useRouter()
  const [files, setFiles] = useState<ReturnType<typeof getRecentFiles>>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadFiles = () => {
    setFiles(getRecentFiles(20))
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
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent" />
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
            <div>
              <h1 className="text-3xl font-bold">Recent</h1>
              <p className="text-muted-foreground mt-1">Files you've recently uploaded or modified</p>
            </div>

            {files.length === 0 ? (
              <div className="text-center py-16">
                <Clock className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-20" />
                <h3 className="text-lg font-medium mb-2">No recent files</h3>
                <p className="text-sm text-muted-foreground">Files you upload will appear here</p>
              </div>
            ) : (
              <div className="space-y-2">
                {files.map((file) => (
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
