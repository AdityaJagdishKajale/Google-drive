"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X, File, CheckCircle2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { saveFile, formatFileSize } from "@/lib/file-storage"
import { getUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

interface UploadFile {
  file: File
  progress: number
  status: "uploading" | "complete" | "error"
}

export function UploadDialog({
  children,
  onUploadComplete,
}: { children: React.ReactNode; onUploadComplete?: () => void }) {
  const [open, setOpen] = useState(false)
  const [files, setFiles] = useState<UploadFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles) return

    const user = getUser()
    if (!user) {
      toast({
        title: "Error",
        description: "You must be logged in to upload files",
        variant: "destructive",
      })
      return
    }

    const newFiles: UploadFile[] = Array.from(selectedFiles).map((file) => ({
      file,
      progress: 0,
      status: "uploading" as const,
    }))

    setFiles((prev) => [...prev, ...newFiles])

    for (const uploadFile of newFiles) {
      try {
        const progressInterval = setInterval(() => {
          setFiles((prev) =>
            prev.map((f) => (f.file === uploadFile.file && f.progress < 90 ? { ...f, progress: f.progress + 10 } : f)),
          )
        }, 100)

        await saveFile(uploadFile.file, user.email)

        clearInterval(progressInterval)

        setFiles((prev) =>
          prev.map((f) => (f.file === uploadFile.file ? { ...f, progress: 100, status: "complete" } : f)),
        )

        toast({
          title: "Upload complete",
          description: `${uploadFile.file.name} has been uploaded successfully`,
        })
      } catch (error) {
        setFiles((prev) => prev.map((f) => (f.file === uploadFile.file ? { ...f, status: "error" } : f)))

        toast({
          title: "Upload failed",
          description: `Failed to upload ${uploadFile.file.name}`,
          variant: "destructive",
        })
      }
    }

    setTimeout(() => {
      setShowSuccess(true)
    }, 1000)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const removeFile = (fileName: string) => {
    setFiles((prev) => prev.filter((f) => f.file.name !== fileName))
  }

  const handleCloseSuccess = () => {
    setShowSuccess(false)
    setFiles([])
    setOpen(false)
    onUploadComplete?.()
  }

  if (showSuccess) {
    const successfulFiles = files.filter((f) => f.status === "complete")
    const failedFiles = files.filter((f) => f.status === "error")

    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <DialogTitle className="text-center text-2xl">Upload Successful!</DialogTitle>
            <DialogDescription className="text-center">
              {successfulFiles.length} {successfulFiles.length === 1 ? "file" : "files"} uploaded successfully
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              {successfulFiles.map((file) => (
                <div key={file.file.name} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatFileSize(file.file.size)}</p>
                  </div>
                </div>
              ))}
            </div>

            {failedFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-destructive">
                  {failedFiles.length} {failedFiles.length === 1 ? "file" : "files"} failed to upload
                </p>
                {failedFiles.map((file) => (
                  <div
                    key={file.file.name}
                    className="flex items-center gap-3 p-3 rounded-lg border border-destructive/50 bg-destructive/5"
                  >
                    <X className="h-5 w-5 text-destructive flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.file.name}</p>
                      <p className="text-xs text-muted-foreground">{formatFileSize(file.file.size)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Button className="flex-1" onClick={handleCloseSuccess}>
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Files</DialogTitle>
          <DialogDescription>Drag and drop files or click to browse</DialogDescription>
        </DialogHeader>

        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? "border-primary bg-primary/5" : "border-border"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />

          <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-sm font-medium mb-1">Drop files here or click to browse</p>
          <p className="text-xs text-muted-foreground mb-4">Supports: PDF, Images, Videos, Documents (Max 100MB)</p>
          <Button onClick={() => fileInputRef.current?.click()}>Select Files</Button>
        </div>

        {files.length > 0 && (
          <div className="space-y-3 max-h-64 overflow-auto">
            {files.map((file) => (
              <div key={file.file.name} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                <File className="h-8 w-8 text-muted-foreground flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium truncate">{file.file.name}</p>
                    <span className="text-xs text-muted-foreground">{formatFileSize(file.file.size)}</span>
                  </div>
                  {file.status === "complete" ? (
                    <div className="flex items-center gap-2 text-xs text-primary">
                      <CheckCircle2 className="h-3 w-3" />
                      Upload complete
                    </div>
                  ) : file.status === "error" ? (
                    <div className="text-xs text-destructive">Upload failed</div>
                  ) : (
                    <Progress value={file.progress} className="h-1" />
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex-shrink-0"
                  onClick={() => removeFile(file.file.name)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
