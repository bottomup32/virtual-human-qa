'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import {
  Upload,
  Save,
  Settings2,
  FileType,
  Link,
  MessageSquare,
  Eye,
  Trash2,
  History,
  Wand2
} from 'lucide-react'
import { Progress } from '@/components/ui/progress'

interface FileItem {
  id: string
  name: string
  type: string
  size: string
  status: 'uploading' | 'success' | 'error'
  progress: number
  content?: string
  preview?: string
}

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  preview?: string
  suggestions?: string[]
}

export default function PreprocessingPage() {
  const [activeTab, setActiveTab] = useState('upload')
  const [files, setFiles] = useState<FileItem[]>([])
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [userInput, setUserInput] = useState('')
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null)

  // Dummy data for demonstration
  const dummyFiles: FileItem[] = [
    {
      id: '1',
      name: 'company_report.pdf',
      type: 'PDF',
      size: '2.4 MB',
      status: 'success',
      progress: 100,
      content: '원본 텍스트: 우리 회사는 2023년 4분기에 매출 150% 성장을 달성했습니다...',
      preview: '정제된 텍스트:\n1. 2023년 4분기 매출 성장률: 150%\n2. 주요 성과 지표...'
    },
    {
      id: '2',
      name: 'meeting_notes.docx',
      type: 'DOCX',
      size: '1.1 MB',
      status: 'uploading',
      progress: 45,
      content: '회의 내용: 1. 프로젝트 진행상황 검토\n2. 리스크 분석\n3. 다음 단계 계획...',
      preview: '회의록 요약:\n- 프로젝트 현황: 80% 완료\n- 주요 리스크: 일정 지연\n- 액션 아이템: ...'
    }
  ]

  const presetOptions = [
    { id: 'basic', name: '기본 전처리', description: '공백 제거, 맞춤법 검사, 문장 분리' },
    { id: 'qa', name: 'Q&A 변환', description: '텍스트를 질문-답변 형식으로 변환' },
    { id: 'summary', name: '요약 생성', description: '긴 텍스트를 요약하여 핵심 포인트 추출' }
  ]

  const dummyChatMessages: ChatMessage[] = [
    {
      id: '1',
      role: 'user',
      content: 'Please remove all unnecessary whitespace and format the paragraphs.',
      timestamp: new Date().toISOString()
    },
    {
      id: '2',
      role: 'assistant',
      content: "I've cleaned up the whitespace and formatted the paragraphs. Would you like to see a preview?",
      timestamp: new Date().toISOString()
    }
  ]

  const handleFileUpload = () => {
    // Dummy implementation for UI demonstration
    const newFiles = [...dummyFiles]
    setFiles(newFiles)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    // Dummy implementation for UI demonstration
    const newFiles = [...dummyFiles]
    setFiles(newFiles)
  }

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userInput.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userInput,
      timestamp: new Date().toISOString()
    }

    setChatMessages([...chatMessages, newMessage])
    setUserInput('')

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I've processed your request. The text has been updated according to your specifications.",
        timestamp: new Date().toISOString()
      }
      setChatMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Text Preprocessing</h1>
        <Button variant="outline">
          <History className="w-4 h-4 mr-2" />
          History
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">File Upload & Preview</TabsTrigger>
          <TabsTrigger value="chat">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Files</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary/50 transition-colors"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4 space-y-2">
                    <Button variant="secondary" className="mr-2">
                      <FileType className="w-4 h-4 mr-2" />
                      Choose Files
                      <Input
                        type="file"
                        className="hidden"
                        onChange={handleFileUpload}
                        multiple
                        accept=".txt,.csv,.pdf,.docx,.pptx,.jpg,.png"
                      />
                    </Button>
                    <Button variant="secondary">
                      <Link className="w-4 h-4 mr-2" />
                      Add URL
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Supports PDF, DOCX, PPTX, CSV, Images, and URLs
                  </p>
                </div>

                <div className="space-y-2">
                  {files.map((file) => (
                    <div key={file.id} className="bg-secondary/20 p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <FileType className="w-4 h-4 mr-2" />
                          <span className="font-medium">{file.name}</span>
                          <Badge variant="secondary" className="ml-2">
                            {file.type}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {file.status === 'uploading' && (
                        <Progress value={file.progress} className="h-1" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preview & Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Auto Spell Check</Label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Remove Duplicates</Label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Extract Key Points</Label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Format as Q&A</Label>
                    <Switch />
                  </div>
                </div>

                <ScrollArea className="h-[300px] border rounded-md p-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-medium">Original Text</h3>
                      <p className="text-sm text-gray-600">
                        Your uploaded content will appear here...
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-medium">Processed Text</h3>
                      <p className="text-sm text-gray-600">
                        Processed content will appear here...
                      </p>
                    </div>
                  </div>
                </ScrollArea>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline">
                    <Save className="w-4 h-4 mr-2" />
                    Save Preset
                  </Button>
                  <Button>
                    <Settings2 className="w-4 h-4 mr-2" />
                    Process
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Preprocessing Assistant</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`rounded-lg p-3 max-w-[80%] ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <form onSubmit={handleChatSubmit} className="mt-4">
                <div className="flex space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="shrink-0"
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    Suggest
                  </Button>
                  <Input
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type your preprocessing instructions..."
                    className="flex-1"
                  />
                  <Button type="submit" className="shrink-0">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 