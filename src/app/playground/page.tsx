'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/playground/StarRating"
import { Volume2, StopCircle, Send, Mic, Play, Loader2, RefreshCcw } from "lucide-react"
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"

// Message 인터페이스 정의
interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  feedback?: {
    rating: number
    comment?: string
  }
}

interface TestCase {
  id: string
  question: string
  expectedAnswer: string
  status: 'pending' | 'testing' | 'completed'
  accuracy?: number
}

// ChatPlayground 컴포넌트 정의
export default function PlaygroundPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState<string | null>(null)
  const [feedbackComment, setFeedbackComment] = useState("")
  const [testCases, setTestCases] = useState<TestCase[]>([
    {
      id: '1',
      question: "What are your operating hours?",
      expectedAnswer: "Our store is open from 9 AM to 9 PM every day.",
      status: 'pending'
    },
    {
      id: '2',
      question: "Do you offer delivery services?",
      expectedAnswer: "Yes, we offer free delivery for orders over $50.",
      status: 'completed',
      accuracy: 95
    }
  ])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input
    }

    setMessages(prev => [...prev, newMessage])
    setInput("")
    setIsLoading(true)

    // Simulate DB query delay
    setTimeout(() => {
      const response = "This is a sample response from the Q&A database. The actual response will be fetched from the database based on the user's question."
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  const startRecording = () => {
    setIsRecording(true)
    // Simulate recording for 3 seconds
    setTimeout(() => {
      setIsRecording(false)
      const newMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: "This is a transcribed voice input (simulated)."
      }
      setMessages(prev => [...prev, newMessage])
      setIsLoading(true)

      // Simulate response
      setTimeout(() => {
        const response = "This is a sample response for voice input from the Q&A database."
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response
        }
        setMessages(prev => [...prev, assistantMessage])
        setIsLoading(false)
      }, 1000)
    }, 3000)
  }

  const generateTestCases = () => {
    // Simulate test case generation
    setTestCases(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        question: "What is your return policy?",
        expectedAnswer: "Returns are accepted within 30 days of purchase with receipt.",
        status: 'pending'
      }
    ])
  }

  const runTest = (testId: string) => {
    setTestCases(prev => prev.map(test => 
      test.id === testId 
        ? { ...test, status: 'testing' }
        : test
    ))

    // Simulate test execution
    setTimeout(() => {
      setTestCases(prev => prev.map(test => 
        test.id === testId 
          ? { ...test, status: 'completed', accuracy: Math.floor(Math.random() * 20) + 80 }
          : test
      ))
    }, 2000)
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Q&A Testing Playground</h1>
      
      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="text">Text Chat Testing</TabsTrigger>
          <TabsTrigger value="voice">Voice Testing</TabsTrigger>
        </TabsList>
        
        <TabsContent value="text">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col h-[600px]">
                <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="flex-1">{message.content}</p>
                          {message.role === "assistant" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setCurrentPlayingId(
                                  currentPlayingId === message.id ? null : message.id
                                )
                              }}
                              className="h-8 w-8"
                            >
                              {currentPlayingId === message.id ? (
                                <StopCircle className="h-4 w-4" />
                              ) : (
                                <Volume2 className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                        </div>
                        {message.role === "assistant" && (
                          <>
                            <div className="mt-2 border-t pt-2">
                              <StarRating 
                                onRate={(rating) => {
                                  setShowFeedback(message.id)
                                  setMessages(prev => prev.map(msg => 
                                    msg.id === message.id 
                                      ? { ...msg, feedback: { ...msg.feedback, rating } }
                                      : msg
                                  ))
                                }}
                              />
                            </div>
                            {showFeedback === message.id && (
                              <div className="mt-2">
                                <Textarea
                                  placeholder="Add your feedback here..."
                                  value={feedbackComment}
                                  onChange={(e) => setFeedbackComment(e.target.value)}
                                  className="min-h-[80px] mb-2"
                                />
                                <Button
                                  size="sm"
                                  onClick={() => setShowFeedback(null)}
                                >
                                  Submit Feedback
                                </Button>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <p>Searching Q&A Database...</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question here..."
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="voice">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Voice Input Testing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center gap-4">
                  <Button
                    size="lg"
                    variant={isRecording ? "destructive" : "default"}
                    className="w-32 h-32 rounded-full"
                    onClick={() => isRecording ? setIsRecording(false) : startRecording()}
                  >
                    <Mic className={`h-16 w-16 ${isRecording ? 'animate-pulse' : ''}`} />
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    {isRecording ? "Recording... Click to stop" : "Click to start recording"}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>Automated Test Cases</span>
                  <Button onClick={generateTestCases} variant="outline" size="sm">
                    <RefreshCcw className="h-4 w-4 mr-2" />
                    Generate Tests
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {testCases.map((test) => (
                    <div
                      key={test.id}
                      className="p-4 rounded-lg border"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <p className="font-medium">Q: {test.question}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            A: {test.expectedAnswer}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={test.status === 'testing'}
                          onClick={() => runTest(test.id)}
                        >
                          {test.status === 'testing' ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      {test.status === 'completed' && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="text-sm">Accuracy:</div>
                          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary"
                              style={{ width: `${test.accuracy}%` }}
                            />
                          </div>
                          <div className="text-sm font-medium">{test.accuracy}%</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}