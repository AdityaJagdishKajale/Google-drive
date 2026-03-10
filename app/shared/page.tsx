import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { FileCard } from "@/components/file-card"
import { FolderCard } from "@/components/folder-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StoredFile } from "@/lib/file-storage"

export default function SharedPage() {
  const sharedFiles: StoredFile[] = [
    {
      id: "shared_1",
      name: "Q4_Report.pdf",
      size: 5452595,
      uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      uploadedBy: "Jane Doe",
      type: "application/pdf",
      blobUrl: "#",
      shared: true
    },
    {
      id: "shared_2",
      name: "Team_Event.jpg",
      size: 2936012,
      uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      uploadedBy: "John Smith",
      type: "image/jpeg",
      blobUrl: "#",
      shared: true
    },
  ]

  const sharedFolders = [
    { name: "Marketing Campaign", fileCount: 42, date: "Shared 1 week ago", href: "/folders/marketing" },
    { name: "Client Files", fileCount: 89, date: "Shared 2 weeks ago", href: "/folders/clients" },
  ]

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Shared with me</h1>
              <p className="text-muted-foreground mt-1">Files and folders others have shared with you</p>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="files">Files</TabsTrigger>
                <TabsTrigger value="folders">Folders</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Shared Folders</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {sharedFolders.map((folder) => (
                      <FolderCard key={folder.name} {...folder} />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Shared Files</h3>
                  <div className="space-y-2">
                    {sharedFiles.map((file) => (
                      <FileCard key={file.id} file={file} />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="files" className="space-y-2 mt-6">
                {sharedFiles.map((file) => (
                  <FileCard key={file.id} file={file} />
                ))}
              </TabsContent>

              <TabsContent value="folders" className="mt-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {sharedFolders.map((folder) => (
                    <FolderCard key={folder.name} {...folder} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
