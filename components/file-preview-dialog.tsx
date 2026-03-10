"use client"

import type React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import type { StoredFile } from "@/lib/file-storage"

interface FilePreviewDialogProps {
  file: StoredFile
  children: React.ReactNode
}

export function FilePreviewDialog({ file, children }: FilePreviewDialogProps) {
  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = file.blobUrl
    link.download = file.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const renderPreview = () => {
    if (file.type.startsWith("image/")) {
      return (
        <div className="flex items-center justify-center bg-muted/30 rounded-lg p-8">
          <img
            src={file.blobUrl || "/placeholder.svg"}
            alt={file.name}
            className="max-h-[500px] max-w-full rounded-lg object-contain"
          />
        </div>
      )
    }

    if (file.type === "application/pdf") {
      return (
        <div className="flex items-center justify-center bg-muted/30 rounded-lg p-8 h-[500px]">
          <iframe src={file.blobUrl} className="w-full h-full rounded-lg" title={file.name} />
        </div>
      )
    }

    if (file.type.startsWith("video/")) {
      return (
        <div className="bg-black rounded-lg overflow-hidden">
          <video controls className="w-full max-h-[500px]" src={file.blobUrl}>
            Your browser does not support the video tag.
          </video>
        </div>
      )
    }

    if (file.type.startsWith("audio/")) {
      return (
        <div className="flex items-center justify-center bg-muted/30 rounded-lg p-16">
          <div className="text-center w-full">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 mb-4">
              <svg className="w-12 h-12 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 3v14l-5-4H1V7h4l5-4z" />
              </svg>
            </div>
            <p className="font-medium mb-4">{file.name}</p>
            <audio controls className="w-full max-w-md mx-auto" src={file.blobUrl}>
              Your browser does not support the audio element.
            </audio>
          </div>
        </div>
      )
    }

    return (
      <div className="flex items-center justify-center bg-muted/30 rounded-lg p-16">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-muted mb-4">
            <svg className="w-12 h-12 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 2h12l4 4v12H4V2zm2 2v12h8V4H6z" />
            </svg>
          </div>
          <p className="font-medium mb-2">{file.name}</p>
          <p className="text-sm text-muted-foreground mb-4">Preview not available for this file type</p>
          <Button onClick={handleDownload}>Download to view</Button>
        </div>
      </div>
    )
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-lg">{file.name}</DialogTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </DialogHeader>
        {renderPreview()}
      </DialogContent>
    </Dialog>
  )
}
