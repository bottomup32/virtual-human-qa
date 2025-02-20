'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { useStore } from '@/lib/store'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import {
  Settings,
  Play,
  FileText,
  AlertCircle,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  MessageSquare,
  Volume2,
  Tag,
  RefreshCw,
  Search
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function QAGenerationPage() {
  const { qaPairs, processingStatus, addQAPair } = useStore()
  const [selectedModel, setSelectedModel] = useState('gpt-4-mini')
  const [goal, setGoal] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  // Enhanced dummy data with more fields from the spec
  const dummyQAPairs = [
    {
      id: '1',
      question: 'What is the return policy for damaged items?',
      answer: 'Damaged items can be returned within 30 days of purchase with original packaging. We provide a full refund or replacement based on availability.',
      category: 'Customer Service',
      subcategory: 'Returns',
      intent: 'return_policy damaged_items',
      description: 'Information about returning damaged products',
      tts: 'rɪˈtɜrn ˈpɒlɪsi',
      status: 'approved',
      metrics: {
        accuracy: 0.95,
        completeness: 0.88,
        relevance: 0.92
      }
    },
    {
      id: '2',
      question: 'How do I track my international shipment?',
      answer: 'You can track international shipments by logging into your account and visiting the order tracking page. Enter your tracking number to see real-time updates.',
      category: 'Shipping',
      subcategory: 'International',
      intent: 'track_order international_shipping',
      description: 'Guidance for tracking international orders',
      tts: 'ˈʃɪpmənt ˈtrækɪŋ',
      status: 'reviewing',
      metrics: {
        accuracy: 0.89,
        completeness: 0.85,
        relevance: 0.90
      }
    }
  ]

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Q&A Generation</h1>
          <p className="text-muted-foreground mt-2">
            Generate and manage question-answer pairs with AI assistance
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Settings className="w-4 h-4 mr-2" />
                Generation Settings
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Generation Settings</DialogTitle>
                <DialogDescription>
                  Configure the Q&A generation parameters
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Model Selection</Label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4-mini">GPT-4 Mini</SelectItem>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="claude-3">Claude 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Generation Goal</Label>
                  <Input
                    placeholder="e.g., Sales-focused responses"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Answer Length</Label>
                  <Slider
                    defaultValue={[50]}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Response Style</Label>
                  <Select defaultValue="conversational">
                    <SelectTrigger>
                      <SelectValue placeholder="Select Style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="concise">Concise</SelectItem>
                      <SelectItem value="detailed">Detailed</SelectItem>
                      <SelectItem value="conversational">Conversational</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="default">
            <Play className="w-4 h-4 mr-2" />
            Generate Q&A
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle>Generated Q&A Pairs</CardTitle>
            <div className="flex gap-2">
              <div className="flex gap-2 items-center bg-secondary rounded-lg px-3 py-1">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search Q&A pairs..."
                  className="border-0 bg-transparent focus-visible:ring-0 p-0 h-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="customer-service">Customer Service</SelectItem>
                  <SelectItem value="shipping">Shipping</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>Answer</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Intent</TableHead>
                  <TableHead>Metrics</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dummyQAPairs.map((pair) => (
                  <TableRow key={pair.id}>
                    <TableCell className="font-medium">{pair.question}</TableCell>
                    <TableCell>{pair.answer}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="mr-1">
                        {pair.category}
                      </Badge>
                      <Badge variant="outline">
                        {pair.subcategory}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm">{pair.intent}</span>
                        {pair.tts && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Volume2 className="w-3 h-3" />
                            {pair.tts}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs">Accuracy</span>
                          <Progress value={pair.metrics?.accuracy * 100} className="h-2 w-20" />
                          <span className="text-xs font-medium">{Math.round(pair.metrics?.accuracy * 100)}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs">Relevance</span>
                          <Progress value={pair.metrics?.relevance * 100} className="h-2 w-20" />
                          <span className="text-xs font-medium">{Math.round(pair.metrics?.relevance * 100)}%</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={pair.status === 'approved' ? 'success' : 'warning'}
                        className="capitalize"
                      >
                        {pair.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <Settings className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Regenerate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Tag className="w-4 h-4 mr-2" />
                            Update Categories
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {processingStatus.isProcessing && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{processingStatus.stage}</span>
                <span>{Math.round(processingStatus.progress)}%</span>
              </div>
              <Progress value={processingStatus.progress} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
} 