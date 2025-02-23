"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/playground/StarRating"
import { Volume2, StopCircle, Send, Loader2 } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  feedback?: {
    rating: number | undefined
    comment?: string
  }
}

export default function ChatPlayground() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState<string | null>(null)
  const [feedbackComment, setFeedbackComment] = useState("")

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

    try {
      // TODO: Q&A DB 쿼리 구현
      // 실제 구현시 아래와 같은 형태로 DB 쿼리 필요:
      // const response = await queryQADatabase(input)
      const response = "이것은 Q&A DB에서 가져온 샘플 응답입니다. 실제 구현시에는 데이터베이스에서 가져온 응답으로 대체됩니다."
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error querying Q&A DB:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const playResponse = (text: string, messageId: string) => {
    window.speechSynthesis.cancel()
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ko-KR'
    
    // 음성 속성 설정
    utterance.rate = 1.0  // 속도
    utterance.pitch = 1.0 // 음높이
    utterance.volume = 1.0 // 볼륨
    
    utterance.onstart = () => {
      setIsPlaying(true)
      setCurrentPlayingId(messageId)
    }
    
    utterance.onend = () => {
      setIsPlaying(false)
      setCurrentPlayingId(null)
    }

    utterance.onerror = () => {
      setIsPlaying(false)
      setCurrentPlayingId(null)
      console.error("TTS Error")
    }

    window.speechSynthesis.speak(utterance)
  }

  const stopPlaying = () => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setCurrentPlayingId(null)
  }

  const handleFeedback = (messageId: string, rating: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedback: { ...msg.feedback, rating } }
        : msg
    ))
    setShowFeedback(messageId)
  }

  const submitFeedback = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { 
            ...msg, 
            feedback: { 
              rating: msg.feedback?.rating,
              comment: feedbackComment 
            } 
          }
        : msg
    ))
    setShowFeedback(null)
    setFeedbackComment("")
    // TODO: 피드백 데이터 저장 구현
  }

  return (
    <Card className="p-6">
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
                        if (isPlaying && currentPlayingId === message.id) {
                          stopPlaying()
                        } else {
                          playResponse(message.content, message.id)
                        }
                      }}
                      className="h-8 w-8"
                    >
                      {isPlaying && currentPlayingId === message.id ? (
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
                        onRate={(rating) => handleFeedback(message.id, rating)}
                        initialRating={message.feedback?.rating}
                      />
                    </div>
                    {showFeedback === message.id && (
                      <div className="mt-2">
                        <Textarea
                          placeholder="Add your feedback comment here..."
                          value={feedbackComment}
                          onChange={(e) => setFeedbackComment(e.target.value)}
                          className="min-h-[80px] mb-2"
                        />
                        <Button
                          size="sm"
                          onClick={() => submitFeedback(message.id)}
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
            className="px-6"
          >
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </form>
      </div>
    </Card>
  )
} 