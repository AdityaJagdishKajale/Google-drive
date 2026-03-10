"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { FileCard } from "@/components/file-card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Trash2, RotateCcw } from "lucide-react"
import { getUser } from "@/lib/auth"
import { getTrashFiles, restoreFromTrash, permanentlyDelete, emptyTrash } from "@/lib/file-storage"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function TrashPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [files, setFiles] = useState<ReturnType<typeof getTrashFiles>>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showEmptyDialog, setShowEmptyDialog] = useState(false)

  const loadFiles = () => {
    setFiles(getTrashFiles())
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

  const handleEmptyTrash = () => {
    emptyTrash()
    toast({ title: "Trash emptied", description: "All items have been permanently deleted" })
    setShowEmptyDialog(false)
    loadFiles()
  }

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
    <>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold">Trash</h1>
                  <p className="text-muted-foreground mt-1">Items will be permanently deleted after 30 days</p>
                </div>
                {files.length > 0 && (
                  <Button variant="destructive" className="gap-2" onClick={() => setShowEmptyDialog(true)}>
                    <Trash2 className="h-4 w-4" />
                    Empty Trash
                  </Button>
                )}
              </div>

              {files.length > 0 && (
                <Alert>
                  <AlertDescription>
                    Files in trash will be automatically deleted after 30 days. You can restore them before then.
                  </AlertDescription>
                </Alert>
              )}

              {files.length === 0 ? (
                <div className="text-center py-16">
                  <Trash2 className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-20" />
                  <h3 className="text-lg font-medium mb-2">Trash is empty</h3>
                  <p className="text-sm text-muted-foreground">Deleted files will appear here</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {files.map((file) => (
                    <div key={file.id} className="flex items-center gap-2">
                      <div className="flex-1">
                        <FileCard file={file} onUpdate={loadFiles} />
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          restoreFromTrash(file.id)
                          toast({ title: "File restored", description: `${file.name} has been restored` })
                          loadFiles()
                        }}
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Restore
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          permanentlyDelete(file.id)
                          toast({ title: "File deleted", description: `${file.name} permanently deleted` })
                          loadFiles()
                        }}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <AlertDialog open={showEmptyDialog} onOpenChange={setShowEmptyDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Empty trash?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all items in trash. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEmptyTrash} className="bg-destructive text-destructive-foreground">
              Empty Trash
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
