"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Trophy,
  Bot,
  User,
  Send,
  Settings,
  Award,
  TrendingUp,
  Flame,
} from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Link from "next/link"
import { Calendar } from "@/components/ui/calendar"

type Message = {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const quizzes = [
  {
    id: 1,
    title: "Earthquake Safety Basics",
    description: "Learn essential earthquake preparedness and response techniques",
    questions: 10,
    duration: "5 min",
    difficulty: "Beginner",
    completed: true,
    score: 85,
  },
  {
    id: 2,
    title: "Flood Emergency Response",
    description: "Understanding flood risks and emergency procedures",
    questions: 12,
    duration: "7 min",
    difficulty: "Intermediate",
    completed: false,
  },
  {
    id: 3,
    title: "Fire Safety & Prevention",
    description: "Critical fire safety knowledge and evacuation strategies",
    questions: 15,
    duration: "8 min",
    difficulty: "Beginner",
    completed: true,
    score: 92,
  },
  {
    id: 4,
    title: "Hurricane Preparedness",
    description: "Advanced hurricane tracking and preparation methods",
    questions: 20,
    duration: "12 min",
    difficulty: "Advanced",
    completed: false,
  },
]

const sampleQuiz = {
  title: "Earthquake Safety Basics",
  questions: [
    {
      id: 1,
      question: "What should you do first when you feel an earthquake?",
      options: ["Run outside immediately", "Drop, Cover, and Hold On", "Stand in a doorway", "Call emergency services"],
      correct: 1,
    },
    {
      id: 2,
      question: "Where is the safest place to be during an earthquake indoors?",
      options: ["Near windows", "Under a sturdy table or desk", "In an elevator", "Standing in the center of the room"],
      correct: 1,
    },
    {
      id: 3,
      question: "How long should you stay in your safe position after shaking stops?",
      options: ["Immediately get up", "Wait 10 seconds", "Wait for official all-clear", "Wait 1 minute"],
      correct: 2,
    },
  ],
}

export default function QuizzesPage() {
  const [activeQuiz, setActiveQuiz] = useState<number | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [showChatbot, setShowChatbot] = useState(false)
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hi! I'm here to help with any doubts you have about the quiz. Feel free to ask me anything!",
      timestamp: new Date(),
    },
  ])
  const [chatInput, setChatInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const [userStats] = useState({
    totalPoints: 1250,
    rank: "Gold",
    league: "Disaster Preparedness League",
    currentStreak: 7,
    longestStreak: 12,
    quizzesCompleted: 15,
  })

  const [streakDates] = useState<Date[]>([
    new Date(2025, 3, 1),
    new Date(2025, 3, 2),
    new Date(2025, 3, 3),
    new Date(2025, 3, 4),
    new Date(2025, 3, 5),
    new Date(2025, 3, 6),
    new Date(2025, 3, 7),
  ])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages])

  const startQuiz = (quizId: number) => {
    setActiveQuiz(quizId)
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
    setShowChatbot(false)
    setChatMessages([
      {
        id: 1,
        role: "assistant",
        content: "Hi! I'm here to help with any doubts you have about the quiz. Feel free to ask me anything!",
        timestamp: new Date(),
      },
    ])
  }

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < sampleQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const calculateScore = () => {
    let correct = 0
    selectedAnswers.forEach((answer, index) => {
      if (answer === sampleQuiz.questions[index].correct) {
        correct++
      }
    })
    return Math.round((correct / sampleQuiz.questions.length) * 100)
  }

  const handleChatSend = async (message?: string) => {
    const messageToSend = message || chatInput
    if (!messageToSend.trim()) return

    const userMessage: Message = {
      id: chatMessages.length + 1,
      role: "user",
      content: messageToSend,
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setChatInput("")
    setIsTyping(true)

    setTimeout(() => {
      const responses: Record<string, string> = {
        earthquake:
          "Great question about earthquakes! The 'Drop, Cover, and Hold On' technique is crucial because it protects you from falling objects and debris. Always stay under cover until the shaking completely stops.",
        answer:
          "Let me help clarify that answer. The correct response is based on established emergency protocols. Would you like me to explain the reasoning behind the correct answer?",
        why: "The correct answer follows safety guidelines established by emergency management experts. These procedures have been tested and proven to save lives in real disaster situations.",
        confused:
          "I understand it can be confusing! Emergency procedures are designed with specific reasons. Which question would you like me to explain in more detail?",
        default:
          "That's a thoughtful question! For specific quiz questions, I can help explain the reasoning behind correct answers and clarify any disaster preparedness concepts. What would you like to know more about?",
      }

      let responseContent = responses.default
      const lowerMessage = messageToSend.toLowerCase()

      if (lowerMessage.includes("earthquake")) responseContent = responses.earthquake
      else if (lowerMessage.includes("answer") || lowerMessage.includes("correct")) responseContent = responses.answer
      else if (lowerMessage.includes("why")) responseContent = responses.why
      else if (lowerMessage.includes("confused") || lowerMessage.includes("don't understand"))
        responseContent = responses.confused

      const assistantMessage: Message = {
        id: chatMessages.length + 2,
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
      }

      setChatMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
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
            {activeQuiz !== null && !showResults ? (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold">{sampleQuiz.title}</h1>
                  <Button variant="outline" onClick={() => setActiveQuiz(null)}>
                    Exit Quiz
                  </Button>
                </div>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardDescription>
                        Question {currentQuestion + 1} of {sampleQuiz.questions.length}
                      </CardDescription>
                      <Badge variant="outline">
                        {Math.round(((currentQuestion + 1) / sampleQuiz.questions.length) * 100)}% Complete
                      </Badge>
                    </div>
                    <Progress
                      value={Math.round(((currentQuestion + 1) / sampleQuiz.questions.length) * 100)}
                      className="h-2"
                    />
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <CardTitle className="text-xl text-balance">
                      {sampleQuiz.questions[currentQuestion].question}
                    </CardTitle>
                    <RadioGroup
                      value={selectedAnswers[currentQuestion]?.toString()}
                      onValueChange={(val) => handleAnswer(Number.parseInt(val))}
                    >
                      {sampleQuiz.questions[currentQuestion].options.map((option, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent cursor-pointer"
                        >
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </CardContent>
                  <CardFooter>
                    <Button
                      onClick={nextQuestion}
                      disabled={selectedAnswers[currentQuestion] === undefined}
                      className="w-full"
                    >
                      {currentQuestion < sampleQuiz.questions.length - 1 ? "Next Question" : "Finish Quiz"}
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            ) : showResults ? (
              <>
                <div className="max-w-2xl mx-auto space-y-6">
                  <Card className="text-center">
                    <CardHeader>
                      <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 rounded-full p-6">
                          <Trophy className="h-16 w-16 text-primary" />
                        </div>
                      </div>
                      <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
                      <CardDescription>Great job on completing {sampleQuiz.title}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <div className="text-6xl font-bold text-primary mb-2">{calculateScore()}%</div>
                        <p className="text-muted-foreground">Your Score</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-left">
                        <div className="p-4 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground">Correct Answers</p>
                          <p className="text-2xl font-bold">
                            {
                              selectedAnswers.filter((answer, index) => answer === sampleQuiz.questions[index].correct)
                                .length
                            }{" "}
                            / {sampleQuiz.questions.length}
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground">Performance</p>
                          <p className="text-2xl font-bold">
                            {calculateScore() >= 80 ? "Excellent" : calculateScore() >= 60 ? "Good" : "Keep Learning"}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                      <div className="flex gap-2 w-full">
                        <Button variant="outline" onClick={() => setActiveQuiz(null)} className="flex-1">
                          Back to Quizzes
                        </Button>
                        <Button onClick={() => startQuiz(activeQuiz!)} className="flex-1">
                          Retake Quiz
                        </Button>
                      </div>
                      <Button onClick={() => setShowChatbot(true)} variant="secondary" className="w-full gap-2">
                        <Bot className="h-4 w-4" />
                        Any Doubts? Ask Me!
                      </Button>
                    </CardFooter>
                  </Card>
                </div>

                <Dialog open={showChatbot} onOpenChange={setShowChatbot}>
                  <DialogContent className="max-w-2xl h-[600px] flex flex-col p-0">
                    <DialogHeader className="p-6 pb-4 border-b">
                      <DialogTitle className="flex items-center gap-2">
                        <div className="bg-primary rounded-full p-2">
                          <Bot className="h-5 w-5 text-primary-foreground" />
                        </div>
                        Any Doubts?
                      </DialogTitle>
                      <DialogDescription>Ask me anything about the quiz or disaster preparedness</DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 p-6" ref={scrollRef}>
                      <div className="space-y-4">
                        {chatMessages.map((message) => (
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

                    <div className="p-6 pt-4 border-t">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          handleChatSend()
                        }}
                        className="flex gap-2"
                      >
                        <Input
                          placeholder="Ask about the quiz or disaster preparedness..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          disabled={isTyping}
                          className="flex-1"
                        />
                        <Button type="submit" disabled={!chatInput.trim() || isTyping} size="icon">
                          <Send className="h-4 w-4" />
                        </Button>
                      </form>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            ) : (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-balance">Disaster Preparedness Quizzes</h1>
                  <p className="text-muted-foreground mt-1">
                    Test your knowledge and improve your emergency response skills
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-primary" />
                        Points & Rank
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <div className="text-3xl font-bold text-primary">{userStats.totalPoints}</div>
                        <p className="text-xs text-muted-foreground">Total Points</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white gap-1">
                          <Award className="h-3 w-3" />
                          {userStats.rank}
                        </Badge>
                        <span className="text-xs text-muted-foreground">League Rank</span>
                      </div>
                      <div className="pt-2 border-t">
                        <p className="text-xs font-medium text-muted-foreground mb-1">{userStats.league}</p>
                        <div className="flex items-center gap-2 text-xs">
                          <TrendingUp className="h-3 w-3 text-secondary" />
                          <span className="text-muted-foreground">{userStats.quizzesCompleted} quizzes completed</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-2">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Flame className="h-4 w-4 text-orange-500" />
                        Streak Calendar
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <Calendar
                            mode="multiple"
                            selected={streakDates}
                            className="rounded-md border w-full"
                            modifiers={{
                              streak: streakDates,
                            }}
                            modifiersClassNames={{
                              streak: "bg-primary text-primary-foreground font-bold",
                            }}
                          />
                        </div>
                        <div className="space-y-3 sm:min-w-[140px]">
                          <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                            <div className="flex items-center gap-2 mb-1">
                              <Flame className="h-4 w-4 text-orange-500" />
                              <span className="text-xs font-medium">Current Streak</span>
                            </div>
                            <div className="text-2xl font-bold text-orange-500">{userStats.currentStreak} days</div>
                          </div>
                          <div className="p-3 rounded-lg bg-muted">
                            <div className="text-xs text-muted-foreground mb-1">Longest Streak</div>
                            <div className="text-xl font-bold">{userStats.longestStreak} days</div>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Complete a quiz daily to maintain your streak!
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {quizzes.map((quiz) => (
                    <Card key={quiz.id} className="flex flex-col">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-xl mb-2">{quiz.title}</CardTitle>
                            <CardDescription>{quiz.description}</CardDescription>
                          </div>
                          {quiz.completed && <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />}
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <Badge className={getDifficultyColor(quiz.difficulty)}>{quiz.difficulty}</Badge>
                          <Badge variant="outline" className="gap-1">
                            <BookOpen className="h-3 w-3" />
                            {quiz.questions} questions
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            <Clock className="h-3 w-3" />
                            {quiz.duration}
                          </Badge>
                        </div>
                        {quiz.completed && quiz.score && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Previous Score</span>
                              <span className="font-semibold">{quiz.score}%</span>
                            </div>
                            <Progress value={quiz.score} className="h-2" />
                          </div>
                        )}
                      </CardContent>
                      <CardFooter>
                        <Button
                          onClick={() => startQuiz(quiz.id)}
                          className="w-full"
                          variant={quiz.completed ? "outline" : "default"}
                        >
                          {quiz.completed ? "Retake Quiz" : "Start Quiz"}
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
