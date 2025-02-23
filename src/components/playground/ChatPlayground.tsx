"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/playground/StarRating"
import { Volume2, StopCircle, Send } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function ChatPlayground() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null)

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
      // TODO: Implement actual Q&A DB query here
      const response = "This is a sample response from the Q&A system."
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error getting response:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const playResponse = (text: string, messageId: string) => {
    // 현재 재생 중인 음성이 있다면 중지
    window.speechSynthesis.cancel()
    
    const utterance = new SpeechSynthesisUtterance(text)
    
    // 한국어 음성으로 설정
    utterance.lang = 'ko-KR'
    
    // 이벤트 핸들러 설정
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
    }

    window.speechSynthesis.speak(utterance)
  }

  const stopPlaying = () => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
    setCurrentPlayingId(null)
  }

  return (
    <Card className="p-6 bg-background border">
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
                      variant={currentPlayingId === message.id ? "secondary" : "outline"}
                      size="icon"
                      onClick={() => {
                        if (currentPlayingId === message.id) {
                          stopPlaying()
                        } else {
                          playResponse(message.content, message.id)
                        }
                      }}
                      className="h-8 w-8 shrink-0"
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
                  <div className="mt-2 border-t pt-2">
                    <StarRating onRate={(rating) => console.log("Rated:", rating)} />
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg p-3">
                <p>Thinking...</p>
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
            variant="default"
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