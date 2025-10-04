"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Navigation, Phone, Clock, Shield, Search, Settings, AlertTriangle } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Link from "next/link"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import Image from "next/image"

const disasterSafePointMap: Record<string, string[]> = {
  earthquake: ["Open Ground", "Evacuation Center", "Emergency Shelter"],
  flood: ["High Ground", "Evacuation Center", "Emergency Shelter"],
  fire: ["Evacuation Center", "Emergency Shelter", "Fire Station"],
  thunderstorm: ["Emergency Shelter", "Community Center"],
  tornado: ["Underground Shelter", "Reinforced Building", "Emergency Shelter"],
  hurricane: ["Evacuation Center", "Emergency Shelter", "High Ground"],
}

const allSafePoints = [
  {
    id: 1,
    name: "Central Park Open Ground",
    type: "Open Ground",
    address: "Central Park, Downtown",
    distance: "0.3 miles",
    capacity: "1000+ people",
    facilities: ["Open Space", "Emergency Assembly Point"],
    phone: "(555) 123-4567",
    hours: "24/7 Access",
    coordinates: { lat: 40.7128, lng: -74.006 },
    suitableFor: ["earthquake"],
  },
  {
    id: 2,
    name: "Hilltop Community Center",
    type: "High Ground",
    address: "456 Hill Road, North District",
    distance: "1.2 miles",
    capacity: "500 people",
    facilities: ["Elevated Location", "Food & Water", "Medical Aid"],
    phone: "(555) 234-5678",
    hours: "24/7 Emergency",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    suitableFor: ["flood"],
  },
  {
    id: 3,
    name: "City Evacuation Center",
    type: "Evacuation Center",
    address: "789 Safety Ave, Central",
    distance: "0.8 miles",
    capacity: "800 people",
    facilities: ["Medical Aid", "Food & Water", "Power Supply", "Communications", "Sleeping Areas"],
    phone: "(555) 345-6789",
    hours: "Opens during emergencies",
    coordinates: { lat: 40.7829, lng: -73.9654 },
    suitableFor: ["earthquake", "flood", "fire", "hurricane"],
  },
  {
    id: 4,
    name: "Underground Shelter Complex",
    type: "Underground Shelter",
    address: "321 Basement Level, West District",
    distance: "1.5 miles",
    capacity: "300 people",
    facilities: ["Reinforced Structure", "Food & Water", "Air Filtration", "Communications"],
    phone: "(555) 456-7890",
    hours: "24/7 Emergency",
    coordinates: { lat: 40.7489, lng: -73.968 },
    suitableFor: ["tornado"],
  },
  {
    id: 5,
    name: "Fire Station 12",
    type: "Fire Station",
    address: "987 Safety Street, Central",
    distance: "0.5 miles",
    capacity: "50 people",
    facilities: ["Emergency Response", "First Aid", "Communications", "Fire Equipment"],
    phone: "(555) 678-9012",
    hours: "24/7",
    coordinates: { lat: 40.7358, lng: -74.0036 },
    suitableFor: ["fire"],
  },
  {
    id: 6,
    name: "Riverside Emergency Shelter",
    type: "Emergency Shelter",
    address: "654 River Road, Riverside",
    distance: "2.1 miles",
    capacity: "600 people",
    facilities: ["Medical Aid", "Food & Water", "Power Supply", "Sanitation", "Sleeping Areas"],
    phone: "(555) 567-8901",
    hours: "Opens during emergencies",
    coordinates: { lat: 40.7282, lng: -74.0776 },
    suitableFor: ["earthquake", "flood", "fire", "thunderstorm", "tornado", "hurricane"],
  },
  {
    id: 7,
    name: "Stadium Open Ground",
    type: "Open Ground",
    address: "123 Sports Complex, East District",
    distance: "1.8 miles",
    capacity: "2000+ people",
    facilities: ["Large Open Space", "Emergency Assembly Point", "Parking"],
    phone: "(555) 789-0123",
    hours: "24/7 Access",
    coordinates: { lat: 40.7456, lng: -73.9889 },
    suitableFor: ["earthquake"],
  },
  {
    id: 8,
    name: "Highland Refuge Point",
    type: "High Ground",
    address: "456 Mountain View, Highland",
    distance: "3.2 miles",
    capacity: "400 people",
    facilities: ["Elevated Location", "Emergency Supplies", "Communications"],
    phone: "(555) 890-1234",
    hours: "24/7 Access",
    coordinates: { lat: 40.7623, lng: -73.9567 },
    suitableFor: ["flood"],
  },
]

const activeAlerts = [
  {
    id: 1,
    type: "earthquake",
    title: "Earthquake Warning",
    severity: "critical",
    location: "Downtown Area",
  },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "Open Ground":
      return "bg-secondary text-secondary-foreground"
    case "High Ground":
      return "bg-primary text-primary-foreground"
    case "Evacuation Center":
      return "bg-destructive text-destructive-foreground"
    case "Underground Shelter":
      return "bg-primary text-primary-foreground"
    case "Emergency Shelter":
      return "bg-primary text-primary-foreground"
    case "Fire Station":
      return "bg-destructive text-destructive-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export default function SafePointsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [safePoints, setSafePoints] = useState(allSafePoints)
  const [activeDisasterType, setActiveDisasterType] = useState<string | null>(null)

  useEffect(() => {
    if (activeAlerts.length > 0) {
      const disasterType = activeAlerts[0].type
      setActiveDisasterType(disasterType)

      // Filter safe points suitable for the current disaster
      const relevantPoints = allSafePoints.filter((point) => point.suitableFor.includes(disasterType))
      setSafePoints(relevantPoints)
    } else {
      setSafePoints(allSafePoints)
      setActiveDisasterType(null)
    }
  }, [])

  const filteredPoints = safePoints.filter((point) => {
    const matchesSearch =
      point.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      point.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || point.type === selectedType
    return matchesSearch && matchesType
  })

  const types = ["all", ...Array.from(new Set(safePoints.map((p) => p.type)))]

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
                <h1 className="text-3xl font-bold text-balance">Safe Points & Shelters</h1>
                <p className="text-muted-foreground mt-1">Find emergency shelters and safe locations near you</p>
              </div>

              {activeDisasterType && (
                <Alert variant="destructive" className="border-l-4 border-l-destructive">
                  <AlertTriangle className="h-5 w-5" />
                  <AlertTitle className="font-bold">Active Emergency Alert</AlertTitle>
                  <AlertDescription>
                    {activeAlerts[0].title} detected in {activeAlerts[0].location}. Showing safe points suitable for{" "}
                    {activeDisasterType} emergencies.
                    {activeDisasterType === "earthquake" && " Proceed to nearest open ground or evacuation center."}
                    {activeDisasterType === "flood" && " Move to high ground immediately."}
                    {activeDisasterType === "fire" && " Evacuate to nearest safe shelter or fire station."}
                  </AlertDescription>
                </Alert>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>
                    {activeDisasterType
                      ? `Safe Locations for ${activeDisasterType.charAt(0).toUpperCase() + activeDisasterType.slice(1)}`
                      : "Search Safe Locations"}
                  </CardTitle>
                  <CardDescription>
                    {activeDisasterType
                      ? `Showing ${filteredPoints.length} safe points suitable for current emergency`
                      : "Find the nearest emergency shelter or safe point"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by name or address..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                    <Button variant="outline" className="gap-2 bg-transparent">
                      <Navigation className="h-4 w-4" />
                      Near Me
                    </Button>
                  </div>

                  <Tabs value={selectedType} onValueChange={setSelectedType}>
                    <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
                      {types.map((type) => (
                        <TabsTrigger key={type} value={type} className="capitalize">
                          {type === "all" ? "All Locations" : type}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                {filteredPoints.map((point) => (
                  <Card key={point.id} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Shield className="h-5 w-5 text-primary" />
                            <CardTitle className="text-lg">{point.name}</CardTitle>
                          </div>
                          <Badge className={getTypeColor(point.type)}>{point.type}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-medium">{point.address}</p>
                            <p className="text-muted-foreground">{point.distance} away</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <a href={`tel:${point.phone}`} className="text-primary hover:underline">
                            {point.phone}
                          </a>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <span>{point.hours}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t">
                        <p className="text-sm font-medium mb-2">Capacity: {point.capacity}</p>
                        <p className="text-sm text-muted-foreground mb-2">Available Facilities:</p>
                        <div className="flex flex-wrap gap-1">
                          {point.facilities.map((facility, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {facility}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                    <CardContent className="pt-0">
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 gap-2 bg-transparent">
                          <Navigation className="h-4 w-4" />
                          Directions
                        </Button>
                        <Button className="flex-1 gap-2">
                          <Phone className="h-4 w-4" />
                          Call
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredPoints.length === 0 && (
                <Card>
                  <CardContent className="py-12 text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No safe points found matching your search.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
