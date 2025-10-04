"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Bot, User, Settings } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Link from "next/link"
import Image from "next/image"

type Message = {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestedQuestions = [
  "What should I do during an earthquake?",
  "How do I prepare an emergency kit?",
  "What are the signs of a tsunami?",
  "How to stay safe during a flood?",
]

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm your disaster preparedness assistant. I can help you learn about emergency procedures, safety tips, and disaster response. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (message?: string) => {
    const messageToSend = message || input
    if (!messageToSend.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: messageToSend,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        earthquake:
          "During an earthquake: 1) DROP to your hands and knees, 2) COVER your head and neck under a sturdy table, 3) HOLD ON until shaking stops. Stay away from windows and heavy objects that could fall.",
        kit: "An emergency kit should include: water (1 gallon per person per day for 3 days), non-perishable food, flashlight, first aid kit, battery-powered radio, extra batteries, whistle, dust mask, plastic sheeting, wrench, manual can opener, local maps, and cell phone with chargers.",
        tsunami:
          "Tsunami warning signs include: strong earthquake lasting 20+ seconds, rapid rise or fall of ocean water, loud ocean roar. If you notice these signs, move to high ground immediately and stay there until officials say it's safe.",
        flood:
          "During a flood: Move to higher ground immediately, avoid walking or driving through flood waters (6 inches can knock you down, 12 inches can carry away a car), stay away from power lines and electrical wires, and listen to emergency broadcasts.",
        default:
          "That's a great question about disaster preparedness! For specific emergencies, I recommend checking official resources or asking about earthquake safety, flood response, tsunami warnings, or emergency kit preparation. What would you like to know more about?",
      }

      let responseContent = responses.default
      const lowerMessage = messageToSend.toLowerCase()

      if (lowerMessage.includes("earthquake")) responseContent = responses.earthquake
      else if (lowerMessage.includes("kit") || lowerMessage.includes("prepare")) responseContent = responses.kit
      else if (lowerMessage.includes("tsunami")) responseContent = responses.tsunami
      else if (lowerMessage.includes("flood")) responseContent = responses.flood

      const assistantMessage: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleSuggestedQuestion = (question: string) => {
    handleSend(question)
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
            <div className="h-[calc(100vh-8rem)] flex flex-col">
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-balance">AI Disaster Assistant</h1>
                <p className="text-muted-foreground mt-1">
                  Get instant answers to your disaster preparedness questions
                </p>
              </div>

              <Card className="flex-1 flex flex-col">
                <CardHeader className="border-b">
                  <CardTitle className="flex items-center gap-2">
                    <div className="bg-primary rounded-full p-2">
                      <Bot className="h-5 w-5 text-primary-foreground" />
                    </div>
                    Suraksha Setu Assistant
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-full p-4" ref={scrollRef}>
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          {message.role === "assistant" && (
                            <Avatar className="h-8 w-8 bg-primary">
                              <AvatarFallback className="bg-primary text-primary-foreground">
                                <Bot className="h-4 w-4" />
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={`max-w-[80%] rounded-lg p-3 ${
                              message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </p>
                          </div>
                          {message.role === "user" && (
                            <Avatar className="h-8 w-8 bg-secondary">
                              <AvatarFallback className="bg-secondary text-secondary-foreground">
                                <User className="h-4 w-4" />
                              </AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex gap-3 justify-start">
                          <Avatar className="h-8 w-8 bg-primary">
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              <Bot className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-muted rounded-lg p-3">
                            <div className="flex gap-1">
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
                              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>

                <CardFooter className="flex-col gap-3 border-t p-4">
                  {messages.length === 1 && (
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground mb-2">Suggested questions:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {suggestedQuestions.map((question, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestedQuestion(question)}
                            className="text-left justify-start h-auto py-2 px-3"
                          >
                            {question}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      handleSend()
                    }}
                    className="flex gap-2 w-full"
                  >
                    <Input
                      placeholder="Ask about disaster preparedness..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      disabled={isTyping}
                      className="flex-1"
                    />
                    <Button type="submit" disabled={!input.trim() || isTyping} size="icon">
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </CardFooter>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
