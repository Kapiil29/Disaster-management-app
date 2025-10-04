import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Cloud, Droplets, Thermometer, AlertTriangle, Wind } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  // Mock weather data
  const weatherData = {
    temperature: 28,
    humidity: 65,
    condition: "Partly Cloudy",
    windSpeed: 12,
  }

  const alerts = [
    {
      id: 1,
      type: "warning",
      title: "Heavy Rain Expected",
      description: "Moderate to heavy rainfall expected in your area between 3 PM - 7 PM today.",
      time: "2 hours ago",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Weather Forecast</h1>
        <p className="text-muted-foreground mt-1">Stay informed about current weather conditions and alerts</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weatherData.temperature}°C</div>
            <p className="text-xs text-muted-foreground">Feels comfortable</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Humidity</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weatherData.humidity}%</div>
            <p className="text-xs text-muted-foreground">Moderate levels</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Condition</CardTitle>
            <Cloud className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weatherData.condition}</div>
            <p className="text-xs text-muted-foreground">Expect some clouds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wind Speed</CardTitle>
            <Wind className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weatherData.windSpeed} km/h</div>
            <p className="text-xs text-muted-foreground">Light breeze</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Active Alerts
          </CardTitle>
          <CardDescription>Important weather alerts and warnings for your area</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {alerts.length > 0 ? (
            alerts.map((alert) => (
              <Alert key={alert.id} variant="default" className="border-l-4 border-l-destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="flex items-center justify-between">
                  {alert.title}
                  <Badge variant="outline" className="ml-2">
                    {alert.time}
                  </Badge>
                </AlertTitle>
                <AlertDescription>{alert.description}</AlertDescription>
              </Alert>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No active alerts at this time.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
