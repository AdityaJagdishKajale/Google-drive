"use client"

import {
  FileText,
  ImageIcon,
  Video,
  Music,
  Archive,
  FileIcon,
  MoreVertical,
  Download,
  Trash2,
  Share2,
  Star,
  Copy,
  Edit,
  Eye,
  FolderInput,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FilePreviewDialog } from "@/components/file-preview-dialog"
import { ShareDialog } from "@/components/share-dialog"
import { useState } from "react"
import { moveToTrash, updateFile, type StoredFile } from "@/lib/file-storage"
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
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface FileCardProps {
  file: StoredFile
  onUpdate?: () => void
}

export function FileCard({ file, onUpdate }: FileCardProps) {
  const { name, size, uploadedAt, favorite } = file
  const type = file.type.startsWith("image/")
    ? "image"
    : file.type.startsWith("video/")
      ? "video"
      : file.type.startsWith("audio/")
        ? "audio"
        : file.type === "application/pdf"
          ? "pdf"
          : file.type.includes("zip")
            ? "zip"
            : "other"

  const Icon = fileIcons[type]
  const { toast } = useToast()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showRenameDialog, setShowRenameDialog] = useState(false)
  const [newName, setNewName] = useState(name)

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = file.blobUrl
    link.download = name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast({ title: "Download started", description: `Downloading ${name}` })
  }

  const handleDelete = () => {
    moveToTrash(file.id)
    toast({ title: "File deleted", description: `${name} has been moved to trash` })
    setShowDeleteDialog(false)
    onUpdate?.()
  }

  const handleRename = () => {
    if (newName && newName !== name) {
      updateFile(file.id, { name: newName })
      toast({ title: "File renamed", description: `Renamed to ${newName}` })
      setShowRenameDialog(false)
      onUpdate?.()
    }
  }

  const handleToggleFavorite = () => {
    updateFile(file.id, { favorite: !favorite })
    toast({
      title: favorite ? "Removed from favorites" : "Added to favorites",
      description: name,
    })
    onUpdate?.()
  }

  const handleCopy = () => {
    toast({ title: "File copied", description: `Created a copy of ${name}` })
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString()
  }

  return (
    <>
      <div className="group relative flex items-center gap-4 rounded-lg border bg-card p-4 hover:bg-accent/50 transition-colors">
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${fileColors[type]}`}>
          <Icon className="h-6 w-6" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium truncate">{name}</p>
            {favorite && <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />}
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
            <span>{formatSize(size)}</span>
            <span>•</span>
            <span>{formatDate(uploadedAt)}</span>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <FilePreviewDialog file={file}>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </DropdownMenuItem>
            </FilePreviewDialog>
            <DropdownMenuItem onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download
            </DropdownMenuItem>
            <ShareDialog fileName={name}>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </DropdownMenuItem>
            </ShareDialog>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setShowRenameDialog(true)}>
              <Edit className="mr-2 h-4 w-4" />
              Rename
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              Make a copy
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleToggleFavorite}>
              <Star className="mr-2 h-4 w-4" />
              {favorite ? "Remove from favorites" : "Add to favorites"}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FolderInput className="mr-2 h-4 w-4" />
              Move to folder
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={() => setShowDeleteDialog(true)}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete file?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{name}"? This will move the file to trash.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showRenameDialog} onOpenChange={setShowRenameDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename file</DialogTitle>
          </DialogHeader>
          <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Enter new name" />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRenameDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRename}>Rename</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

const fileIcons = {
  pdf: FileText,
  image: ImageIcon,
  video: Video,
  audio: Music,
  zip: Archive,
  other: FileIcon,
}

const fileColors = {
  pdf: "bg-red-500/10 text-red-500",
  image: "bg-blue-500/10 text-blue-500",
  video: "bg-purple-500/10 text-purple-500",
  audio: "bg-green-500/10 text-green-500",
  zip: "bg-orange-500/10 text-orange-500",
  other: "bg-muted-foreground/10 text-muted-foreground",
}
