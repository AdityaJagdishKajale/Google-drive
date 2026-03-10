import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { ActivityLog } from "@/components/activity-log"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Download, Share2, Trash2, Edit } from "lucide-react"

export default function ActivityPage() {
  const stats = [
    { label: "Files Uploaded", value: 24, icon: Upload, color: "text-green-500" },
    { label: "Files Downloaded", value: 18, icon: Download, color: "text-blue-500" },
    { label: "Files Shared", value: 12, icon: Share2, color: "text-purple-500" },
    { label: "Files Deleted", value: 5, icon: Trash2, color: "text-red-500" },
  ]

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Activity Log</h1>
              <p className="text-muted-foreground mt-1">Track all your file operations and changes</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.label}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList>
                <TabsTrigger value="all">All Activity</TabsTrigger>
                <TabsTrigger value="uploads">Uploads</TabsTrigger>
                <TabsTrigger value="shares">Shares</TabsTrigger>
                <TabsTrigger value="edits">Edits</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <ActivityLog />
              </TabsContent>

              <TabsContent value="uploads" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Upload History</CardTitle>
                    <CardDescription>All files you've uploaded</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { file: "Project_Proposal.pdf", time: "2 hours ago" },
                        { file: "Design_Mockup.fig", time: "5 hours ago" },
                        { file: "Budget_2024.xlsx", time: "Yesterday" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Upload className="h-4 w-4 text-green-500" />
                            <span className="text-sm font-medium">{item.file}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shares" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Share History</CardTitle>
                    <CardDescription>Files you've shared with others</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { file: "Team_Photo.jpg", time: "5 hours ago" },
                        { file: "Q4_Report.pdf", time: "2 days ago" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Share2 className="h-4 w-4 text-purple-500" />
                            <span className="text-sm font-medium">{item.file}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="edits" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Edit History</CardTitle>
                    <CardDescription>Files you've modified</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { file: "Meeting_Notes.pdf", time: "Yesterday" },
                        { file: "Project_Plan.doc", time: "2 days ago" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Edit className="h-4 w-4 text-orange-500" />
                            <span className="text-sm font-medium">{item.file}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
