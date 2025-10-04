import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Info, AlertCircle, CheckCircle2, Clock, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Link from "next/link"
import Image from "next/image"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Severe Thunderstorm Warning",
    description:
      "Severe thunderstorm warning in effect until 8:00 PM. Expect heavy rain, strong winds up to 60 mph, and possible hail. Seek shelter immediately.",
    location: "Downtown Area, City Center",
    time: "15 minutes ago",
    active: true,
  },
  {
    id: 2,
    type: "warning",
    title: "Flash Flood Watch",
    description:
      "Flash flood watch issued for low-lying areas. Heavy rainfall may cause rapid water accumulation. Avoid driving through flooded roads.",
    location: "Riverside District",
    time: "1 hour ago",
    active: true,
  },
  {
    id: 3,
    type: "advisory",
    title: "Heat Advisory",
    description:
      "High temperatures expected to reach 95°F today. Stay hydrated, limit outdoor activities during peak hours, and check on elderly neighbors.",
    location: "All Districts",
    time: "3 hours ago",
    active: true,
  },
  {
    id: 4,
    type: "info",
    title: "Emergency Drill Scheduled",
    description:
      "City-wide emergency drill scheduled for next Tuesday at 10:00 AM. This is a test of the emergency alert system.",
    location: "Citywide",
    time: "Yesterday",
    active: false,
  },
  {
    id: 5,
    type: "resolved",
    title: "Tornado Warning - Cleared",
    description:
      "Tornado warning has been lifted. All clear issued for affected areas. Resume normal activities with caution.",
    location: "Northern Suburbs",
    time: "2 days ago",
    active: false,
  },
]

const getAlertIcon = (type: string) => {
  switch (type) {
    case "critical":
      return <AlertTriangle className="h-5 w-5" />
    case "warning":
      return <AlertCircle className="h-5 w-5" />
    case "advisory":
      return <Info className="h-5 w-5" />
    case "resolved":
      return <CheckCircle2 className="h-5 w-5" />
    default:
      return <Info className="h-5 w-5" />
  }
}

const getAlertVariant = (type: string) => {
  switch (type) {
    case "critical":
      return "destructive"
    case "warning":
      return "default"
    default:
      return "default"
  }
}

const getAlertBadgeColor = (type: string) => {
  switch (type) {
    case "critical":
      return "bg-destructive text-destructive-foreground"
    case "warning":
      return "bg-primary text-primary-foreground"
    case "advisory":
      return "bg-secondary text-secondary-foreground"
    case "resolved":
      return "bg-muted text-muted-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function AlertsPage() {
  const activeAlerts = alerts.filter((alert) => alert.active)
  const pastAlerts = alerts.filter((alert) => !alert.active)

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
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-balance">Emergency Alerts</h1>
                <p className="text-muted-foreground mt-1">
                  Stay informed about active warnings and advisories in your area
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Active Alerts ({activeAlerts.length})
                  </CardTitle>
                  <CardDescription>Current warnings and advisories requiring your attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activeAlerts.length > 0 ? (
                    activeAlerts.map((alert) => (
                      <Alert
                        key={alert.id}
                        variant={getAlertVariant(alert.type)}
                        className={`border-l-4 ${
                          alert.type === "critical"
                            ? "border-l-destructive"
                            : alert.type === "warning"
                              ? "border-l-primary"
                              : "border-l-secondary"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-3 flex-1">
                            {getAlertIcon(alert.type)}
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <AlertTitle className="mb-0">{alert.title}</AlertTitle>
                                <Badge className={getAlertBadgeColor(alert.type)}>{alert.type.toUpperCase()}</Badge>
                              </div>
                              <AlertDescription className="text-sm leading-relaxed">
                                {alert.description}
                              </AlertDescription>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {alert.time}
                                </span>
                                <span>📍 {alert.location}</span>
                              </div>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Details
                          </Button>
                        </div>
                      </Alert>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle2 className="h-12 w-12 text-secondary mx-auto mb-3" />
                      <p className="text-muted-foreground">No active alerts at this time. Stay safe!</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Past Alerts</CardTitle>
                  <CardDescription>Recently resolved alerts and notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pastAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-3 p-4 rounded-lg border bg-muted/30">
                      <div className="text-muted-foreground">{getAlertIcon(alert.type)}</div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm">{alert.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {alert.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
