"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, CheckCircle2, PlayCircle, Calendar, Settings } from "lucide-react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Link from "next/link"
import Image from "next/image"

const drills = [
  {
    id: 1,
    title: "Earthquake Drop Drill",
    description: "Practice the Drop, Cover, and Hold On technique for earthquake safety",
    duration: "5 minutes",
    participants: "Individual",
    difficulty: "Beginner",
    completed: true,
    lastCompleted: "2 days ago",
    steps: [
      "Find a safe space away from windows and heavy objects",
      "Drop to your hands and knees",
      "Cover your head and neck under a sturdy table",
      "Hold on until shaking stops (simulate 30 seconds)",
      "Wait for all-clear signal before moving",
    ],
  },
  {
    id: 2,
    title: "Fire Evacuation Drill",
    description: "Practice safe and efficient evacuation procedures during a fire emergency",
    duration: "10 minutes",
    participants: "Group",
    difficulty: "Intermediate",
    completed: false,
    steps: [
      "Sound the fire alarm",
      "Check doors for heat before opening",
      "Use designated evacuation routes",
      "Stay low if there's smoke",
      "Meet at designated assembly point",
      "Account for all participants",
    ],
  },
  {
    id: 3,
    title: "Tornado Shelter Drill",
    description: "Learn and practice proper tornado shelter procedures",
    duration: "7 minutes",
    participants: "Individual or Group",
    difficulty: "Beginner",
    completed: true,
    lastCompleted: "1 week ago",
    steps: [
      "Identify your safe room (basement or interior room)",
      "Move quickly to the safe location",
      "Get under sturdy furniture if possible",
      "Protect your head and neck with arms",
      "Stay in position until all-clear is given",
    ],
  },
  {
    id: 4,
    title: "Emergency Communication Drill",
    description: "Practice using emergency communication systems and protocols",
    duration: "15 minutes",
    participants: "Group",
    difficulty: "Advanced",
    completed: false,
    steps: [
      "Test emergency contact list",
      "Practice using emergency radio",
      "Send status updates to emergency contacts",
      "Verify backup communication methods",
      "Document communication log",
    ],
  },
]

export default function DrillsPage() {
  const [activeDrill, setActiveDrill] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [drillComplete, setDrillComplete] = useState(false)

  const startDrill = (drillId: number) => {
    setActiveDrill(drillId)
    setCurrentStep(0)
    setDrillComplete(false)
  }

  const nextStep = () => {
    const drill = drills.find((d) => d.id === activeDrill)
    if (drill && currentStep < drill.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setDrillComplete(true)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-secondary text-secondary-foreground"
      case "Intermediate":
        return "bg-primary text-primary-foreground"
      case "Advanced":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-card-foreground">Suraksha Setu</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10 rounded-full bg-primary/10 p-1">
                <Image src="/logo.jpg" alt="Suraksha Setu Logo" width={32} height={32} className="rounded-full" />
              </div>
              <Link href="/settings">
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </Button>
              </Link>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6">
            {activeDrill !== null ? (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold">{drills.find((d) => d.id === activeDrill)?.title}</h1>
                  <Button variant="outline" onClick={() => setActiveDrill(null)}>
                    Exit Drill
                  </Button>
                </div>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardDescription>
                        Step {currentStep + 1} of {drills.find((d) => d.id === activeDrill)?.steps.length}
                      </CardDescription>
                      <Badge variant="outline">
                        {Math.round(
                          ((currentStep + 1) / (drills.find((d) => d.id === activeDrill)?.steps.length || 1)) * 100,
                        )}
                        % Complete
                      </Badge>
                    </div>
                    <Progress
                      value={Math.round(
                        ((currentStep + 1) / (drills.find((d) => d.id === activeDrill)?.steps.length || 1)) * 100,
                      )}
                      className="h-2"
                    />
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-primary/5 border-l-4 border-l-primary p-6 rounded-lg">
                      <h3 className="text-2xl font-semibold mb-2">Step {currentStep + 1}</h3>
                      <p className="text-lg leading-relaxed">
                        {drills.find((d) => d.id === activeDrill)?.steps[currentStep]}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">All Steps:</p>
                      <div className="space-y-2">
                        {drills
                          .find((d) => d.id === activeDrill)
                          ?.steps.map((step, index) => (
                            <div
                              key={index}
                              className={`flex items-start gap-3 p-3 rounded-lg ${
                                index === currentStep
                                  ? "bg-primary/10 border border-primary"
                                  : index < currentStep
                                    ? "bg-muted/50"
                                    : "bg-muted/20"
                              }`}
                            >
                              <div
                                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                  index < currentStep
                                    ? "bg-secondary text-secondary-foreground"
                                    : index === currentStep
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {index < currentStep ? "✓" : index + 1}
                              </div>
                              <p
                                className={`text-sm ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}
                              >
                                {step}
                              </p>
                            </div>
                          ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button onClick={nextStep} className="w-full">
                      {currentStep < (drills.find((d) => d.id === activeDrill)?.steps.length || 0) - 1
                        ? "Next Step"
                        : "Complete Drill"}
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-balance">Emergency Drills</h1>
                  <p className="text-muted-foreground mt-1">Practice emergency procedures to stay prepared</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {drills.map((drill) => (
                    <Card key={drill.id} className="flex flex-col">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-xl mb-2">{drill.title}</CardTitle>
                            <CardDescription>{drill.description}</CardDescription>
                          </div>
                          {drill.completed && <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />}
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <Badge className={getDifficultyColor(drill.difficulty)}>{drill.difficulty}</Badge>
                          <Badge variant="outline" className="gap-1">
                            <Clock className="h-3 w-3" />
                            {drill.duration}
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            <Users className="h-3 w-3" />
                            {drill.participants}
                          </Badge>
                        </div>
                        {drill.completed && drill.lastCompleted && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Last completed: {drill.lastCompleted}</span>
                          </div>
                        )}
                      </CardContent>
                      <CardFooter>
                        <Button
                          onClick={() => startDrill(drill.id)}
                          className="w-full"
                          variant={drill.completed ? "outline" : "default"}
                        >
                          <PlayCircle className="h-4 w-4 mr-2" />
                          {drill.completed ? "Practice Again" : "Start Drill"}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
