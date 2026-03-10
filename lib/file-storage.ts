export interface StoredFile {
  id: string
  name: string
  size: number
  type: string
  uploadedAt: string
  uploadedBy: string
  favorite?: boolean
  shared?: boolean
  folder?: string
  blobUrl: string
  deleted?: boolean
  deletedAt?: string
}

export function saveFile(file: File, userId: string): Promise<StoredFile> {
  return new Promise((resolve) => {
    const reader = new FileReader()

    reader.onload = () => {
      const storedFile: StoredFile = {
        id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString(),
        uploadedBy: userId,
        blobUrl: reader.result as string,
        favorite: false,
        shared: false,
      }

      const existingFiles = getFiles()
      const updatedFiles = [...existingFiles, storedFile]
      localStorage.setItem("thinkquick_files", JSON.stringify(updatedFiles))

      resolve(storedFile)
    }

    reader.readAsDataURL(file)
  })
}

export function getAllFiles(): StoredFile[] {
  const files = localStorage.getItem("thinkquick_files")
  return files ? JSON.parse(files) : []
}

export function getFiles(): StoredFile[] {
  return getAllFiles().filter((f) => !f.deleted)
}

export function deleteFile(fileId: string): void {
  moveToTrash(fileId)
}

export function moveToTrash(fileId: string): void {
  const files = getAllFiles()
  const updatedFiles = files.map((f) =>
    f.id === fileId ? { ...f, deleted: true, deletedAt: new Date().toISOString() } : f,
  )
  localStorage.setItem("thinkquick_files", JSON.stringify(updatedFiles))
}

export function restoreFromTrash(fileId: string): void {
  const files = getAllFiles()
  const updatedFiles = files.map((f) => {
    if (f.id === fileId) {
      const { deleted, deletedAt, ...rest } = f
      return rest
    }
    return f
  })
  localStorage.setItem("thinkquick_files", JSON.stringify(updatedFiles))
}

export function getTrashFiles(): StoredFile[] {
  return getAllFiles().filter((f) => f.deleted)
}

export function permanentlyDelete(fileId: string): void {
  const files = getAllFiles()
  const updatedFiles = files.filter((f) => f.id !== fileId)
  localStorage.setItem("thinkquick_files", JSON.stringify(updatedFiles))
}

export function emptyTrash(): void {
  const files = getFiles()
  localStorage.setItem("thinkquick_files", JSON.stringify(files))
}

export function updateFile(fileId: string, updates: Partial<StoredFile>): void {
  const files = getAllFiles()
  const updatedFiles = files.map((f) => (f.id === fileId ? { ...f, ...updates } : f))
  localStorage.setItem("thinkquick_files", JSON.stringify(updatedFiles))
}

export function getFavoriteFiles(): StoredFile[] {
  return getFiles().filter((f) => f.favorite)
}

export function getSharedFiles(): StoredFile[] {
  return getFiles().filter((f) => f.shared)
}

export function getRecentFiles(limit = 10): StoredFile[] {
  return getFiles()
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .slice(0, limit)
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffHours < 1) return "Just now"
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
  if (diffDays < 2) return "Yesterday"
  if (diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

export function getFileIcon(type: string): string {
  if (type.startsWith("image/")) return "image"
  if (type.startsWith("video/")) return "video"
  if (type.startsWith("audio/")) return "audio"
  if (type === "application/pdf") return "pdf"
  if (type.includes("zip") || type.includes("archive")) return "zip"
  return "other"
}
