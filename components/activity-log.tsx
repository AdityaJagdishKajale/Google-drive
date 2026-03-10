import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Download, Trash2, Share2, Edit, Folder } from "lucide-react"

interface ActivityItem {
  action: string
  file: string
  time: string
  type: "upload" | "download" | "delete" | "share" | "edit" | "create"
}

const activityIcons = {
  upload: Upload,
  download: Download,
  delete: Trash2,
  share: Share2,
  edit: Edit,
  create: Folder,
}

const activityColors = {
  upload: "text-green-500",
  download: "text-blue-500",
  delete: "text-red-500",
  share: "text-purple-500",
  edit: "text-orange-500",
  create: "text-primary",
}

export function ActivityLog() {
  const activities: ActivityItem[] = [
    { action: "Uploaded", file: "Project_Proposal.pdf", time: "2 hours ago", type: "upload" },
    { action: "Shared", file: "Team_Photo.jpg", time: "5 hours ago", type: "share" },
    { action: "Downloaded", file: "Budget_2024.xlsx", time: "Yesterday", type: "download" },
    { action: "Edited", file: "Meeting_Notes.pdf", time: "Yesterday", type: "edit" },
    { action: "Created folder", file: "New Projects", time: "2 days ago", type: "create" },
    { action: "Deleted", file: "Old_File.doc", time: "3 days ago", type: "delete" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activityIcons[activity.type]
            const colorClass = activityColors[activity.type]

            return (
              <div key={index} className="flex items-start gap-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-muted ${colorClass}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{activity.action}</span> {activity.file}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
