"use client"

import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Code, Target, Lightbulb, Shield, Users, TrendingUp, MessageSquare } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">About Developer</h2>
                <p className="text-muted-foreground">Learn about the creator of ThinkQuick Drive</p>
              </div>
            </div>

            {/* Developer Profile Card */}
            <Card className="border-2">
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <img
                    src="/developer.png"
                    alt="Aditya Jagdish Kajale"
                    className="h-32 w-32 rounded-full object-cover border-4 border-primary/20"
                  />
                  <div className="flex-1 text-center md:text-left">
                    <CardTitle className="text-2xl mb-2">Aditya Jagdish Kajale</CardTitle>
                    <CardDescription className="text-base mb-3">
                      Founder & Developer of ThinkQuick Drive
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      <Badge variant="secondary" className="gap-1">
                        <User className="h-3 w-3" />
                        B.Tech Computer Science
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Code className="h-3 w-3" />
                        Cloud Computing
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Target className="h-3 w-3" />
                        Student Developer
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Who I Am */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Who I Am
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  I am Aditya Jagdish Kajale, the Founder & Developer of this platform. I am currently pursuing a B.Tech
                  in Computer Science with a specialization in Cloud Computing at Lovely Professional University. As a
                  student developer, I am passionate about building practical, real-world applications using modern
                  cloud technologies.
                </p>
              </CardContent>
            </Card>

            {/* What This Platform Is */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  What This Platform Is
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  This platform is a cloud-based file storage and sharing solution designed to help users securely
                  upload, organize, access, and share their files from anywhere. It is built primarily for students,
                  individuals, and small teams who need a simple and reliable way to manage their digital content.
                </p>
              </CardContent>
            </Card>

            {/* Why I Built This Platform */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Why I Built This Platform
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  The idea behind this project came from the need for a simple, student-friendly cloud storage system
                  that is easy to use and accessible. Many existing solutions are complex or over-featured for basic
                  needs. This platform was built to solve that problem by offering a clean, focused, and efficient cloud
                  storage experience while allowing me to apply my learning in cloud computing and full-stack
                  development.
                </p>
              </CardContent>
            </Card>

            {/* What Makes It Different */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  What Makes It Different
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Code className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Simplicity</h4>
                      <p className="text-sm text-muted-foreground">
                        A clean and intuitive interface that is easy to understand and use
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Security</h4>
                      <p className="text-sm text-muted-foreground">
                        Designed with data protection and controlled access in mind
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Student-Focused</h4>
                      <p className="text-sm text-muted-foreground">
                        Built keeping student workflows and requirements at the center
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Lightbulb className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Cloud-Native Design</h4>
                      <p className="text-sm text-muted-foreground">
                        Developed using cloud-first principles for performance and reliability
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technology & Vision */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  Technology & Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  This platform is built on a cloud-based and scalable architecture, ensuring flexibility and future
                  growth. The long-term vision includes adding advanced security features, collaboration tools,
                  performance optimizations, and expanded cloud capabilities to make the platform more powerful and
                  production-ready.
                </p>
                <Separator className="my-4" />
                <div className="flex items-start gap-3 mt-4">
                  <Target className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h4 className="font-semibold mb-2">Vision Statement</h4>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "To create a secure, scalable, and user-friendly cloud storage platform that simplifies file
                      management while leveraging modern cloud computing technologies"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust & Transparency */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Trust & Transparency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  This project is built and maintained by a real developer and is continuously evolving through learning
                  and improvement. Feedback and suggestions are always welcome, and the platform is regularly updated to
                  enhance functionality, usability, and reliability.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
