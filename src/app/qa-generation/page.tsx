'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  Edit,
  Trash2,
  Volume2,
  Tag,
  RefreshCw,
  Search,
  BookOpen,
  Wand2,
  ChevronDown,
  SortAsc,
  Eye,
  EyeOff,
  Info,
  Goal,
  Filter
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
import { Textarea } from "@/components/ui/textarea"

interface QASet {
  id: string
  name: string
  description: string
  createdAt: string
  totalQAs: number
  goal?: string
  sourceDocuments: string[]
  status: 'active' | 'archived' | 'draft'
  lastUpdated: string
}

interface QAPair {
  id: string              // Format: QA-{SET_ID}-{YYMMDD}-{SEQUENCE}
  setId: string          // Reference to parent set
  version: number        // For tracking changes/revisions
  question: string
  answer: string
  category: string
  subcategory: string
  intent: string
  description: string
  tts?: string
  status: 'approved' | 'reviewing' | 'draft'
  metrics: {
    accuracy: number
    completeness: number
    relevance: number
  }
  createdAt: string
  updatedAt: string
  createdBy: string
  updatedBy: string
}

export default function QAGenerationPage() {
  const { processingStatus } = useStore()
  const [selectedModel, setSelectedModel] = useState('gpt-4-mini')
  const [goal, setGoal] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showMetrics, setShowMetrics] = useState(false)
  const [showTTS, setShowTTS] = useState(false)
  const [showDescription, setShowDescription] = useState(false)
  const [sortField, setSortField] = useState('created')
  const [sortOrder, setSortOrder] = useState('desc')
  const [page, setPage] = useState(1)
  const [selectedSetId, setSelectedSetId] = useState<string>('001')
  const itemsPerPage = 20

  // Dummy Q&A Sets with enhanced data
  const dummyQASets: QASet[] = [
    {
      id: 'SET001',
      name: 'Customer Service Q&A',
      description: 'General customer service related questions',
      createdAt: '2023-12-05T10:00:00Z',
      totalQAs: 20,
      goal: 'Create comprehensive customer service Q&A',
      sourceDocuments: ['customer_manual.pdf', 'faq.csv'],
      status: 'active',
      lastUpdated: '2023-12-05T15:00:00Z'
    },
    {
      id: 'SET002',
      name: 'Product Specifications',
      description: 'Technical product details and specifications',
      createdAt: '2023-12-05T11:00:00Z',
      totalQAs: 15,
      goal: 'Technical documentation focused Q&A',
      sourceDocuments: ['product_specs.pdf', 'technical_guide.md'],
      status: 'active',
      lastUpdated: '2023-12-05T16:00:00Z'
    }
  ]

  // Generate ID for Q&A pair with enhanced format
  const generateQAId = (setId: string, index: number) => {
    const timestamp = new Date().toISOString().slice(2, 10).replace(/-/g, '')
    const sequence = String(index + 1).padStart(4, '0')
    return `QA-${setId}-${timestamp}-${sequence}`
  }

  // Function to get the next available sequence number for a set
  const getNextSequence = (setId: string) => {
    const setQAs = dummyQAPairs.filter(qa => qa.setId === setId)
    return setQAs.length + 1
  }

  // Extended dummy data (20 items) with enhanced ID system
  const dummyQAPairs: QAPair[] = Array(20).fill(null).map((_, index) => ({
    id: generateQAId(selectedSetId, index),
    setId: selectedSetId,
    version: 1,
    question: index % 2 === 0 
      ? 'What is the return policy for damaged items?'
      : 'How do I track my international shipment?',
    answer: index % 2 === 0
      ? 'Damaged items can be returned within 30 days of purchase with original packaging. We provide a full refund or replacement based on availability.'
      : 'You can track international shipments by logging into your account and visiting the order tracking page. Enter your tracking number to see real-time updates.',
    category: index % 2 === 0 ? 'Customer Service' : 'Shipping',
    subcategory: index % 2 === 0 ? 'Returns' : 'International',
    intent: index % 2 === 0 
      ? 'return_policy damaged_items'
      : 'track_order international_shipping',
    description: index % 2 === 0
      ? 'Information about returning damaged products'
      : 'Guidance for tracking international orders',
    tts: index % 2 === 0
      ? 'Damaged items can be returned within thirty days of purchase with original packaging. We provide a full refund or replacement based on availability.'
      : 'You can track international shipments by logging into your account and visiting the order tracking page. Enter your tracking number to see real-time updates.',
    status: index % 3 === 0 ? 'approved' : index % 3 === 1 ? 'reviewing' : 'draft',
    metrics: {
      accuracy: 0.85 + (Math.random() * 0.1),
      completeness: 0.80 + (Math.random() * 0.1),
      relevance: 0.88 + (Math.random() * 0.1)
    },
    createdAt: new Date(Date.now() - Math.random() * 10000000).toISOString(),
    updatedAt: new Date(Date.now() - Math.random() * 1000000).toISOString(),
    createdBy: 'system',
    updatedBy: 'system'
  }))

  // Filter QAs by selected set
  const filteredQAPairs = dummyQAPairs.filter(qa => qa.setId === selectedSetId)
  const startIndex = (page - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredQAPairs.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredQAPairs.length / itemsPerPage)

  const selectedSet = dummyQASets.find(set => set.id === selectedSetId)

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Q&A Generation</h1>
          <p className="text-muted-foreground mt-2">
            Create and manage AI-powered question-answer pairs
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedSetId} onValueChange={setSelectedSetId}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select Q&A Set" />
            </SelectTrigger>
            <SelectContent>
              {dummyQASets.map(set => (
                <SelectItem key={set.id} value={set.id}>
                  {set.name}
                </SelectItem>
              ))}
              <SelectItem value="new">+ Create New Set</SelectItem>
            </SelectContent>
          </Select>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Goal className="w-4 h-4 mr-2" />
                Set Goal
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Q&A Set Goal</DialogTitle>
                <DialogDescription>
                  Define the purpose and focus of your Q&A set
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Set Name</Label>
                  <Input 
                    value={selectedSet?.name || ''} 
                    placeholder="e.g., Customer Service Q&A"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Goal Description</Label>
                  <Textarea
                    placeholder="e.g., Product specification focused Q&A, Marketing oriented responses..."
                    value={selectedSet?.goal || ''}
                    className="h-32"
                  />
                  <p className="text-sm text-muted-foreground">
                    Examples:
                    <br />• Technical documentation Q&A focused on product specifications
                    <br />• Customer service oriented Q&A for common inquiries
                    <br />• Marketing focused Q&A highlighting product benefits
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <BookOpen className="w-4 h-4 mr-2" />
                Source
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Source Material</DialogTitle>
                <DialogDescription>
                  Select documents to generate Q&A pairs from
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between p-2 bg-secondary rounded-md">
                    <span className="text-sm">product_manual.pdf</span>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-secondary rounded-md">
                    <span className="text-sm">faq_database.csv</span>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Button className="w-full">Add Documents</Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Generation Settings</DialogTitle>
                <DialogDescription>
                  Configure your Q&A generation parameters and preferences
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>AI Model</Label>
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
                    <Label>Language Style</Label>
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

                <div className="space-y-2">
                  <Label>Answer Length</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      defaultValue={[50]}
                      max={100}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-sm text-muted-foreground w-12 text-right">50%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Number of Q&A Pairs</Label>
                    <Input type="number" defaultValue="10" min="1" max="50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Difficulty Level</Label>
                    <Select defaultValue="intermediate">
                      <SelectTrigger>
                        <SelectValue placeholder="Select Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="default">
            <Wand2 className="w-4 h-4 mr-2" />
            Generate
          </Button>
        </div>
      </div>

      {/* Set Info Card */}
      {selectedSet && (
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold">{selectedSet.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedSet.description}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline">{selectedSet.totalQAs} Q&As</Badge>
                  <Badge variant="secondary">
                    Created: {new Date(selectedSet.createdAt).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Set
                </Button>
                <Button variant="outline" size="sm" className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Set
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Q&A Management Section */}
      <Card className="col-span-full">
        <CardHeader className="pb-3">
          <div className="flex flex-col space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Generated Q&A Pairs</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  ID Format: QA-[SET_ID]-[YYMMDD]-[SEQUENCE]
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMetrics(!showMetrics)}
                >
                  {showMetrics ? (
                    <EyeOff className="w-4 h-4 mr-2" />
                  ) : (
                    <Eye className="w-4 h-4 mr-2" />
                  )}
                  Metrics
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTTS(!showTTS)}
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  TTS
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDescription(!showDescription)}
                >
                  <Info className="w-4 h-4 mr-2" />
                  Description
                </Button>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:items-center md:gap-2">
              <div className="flex-1 flex gap-2 items-center">
                <div className="flex-1 flex gap-2 items-center bg-secondary rounded-lg px-3 py-1">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search in questions, answers, and metadata..."
                    className="border-0 bg-transparent focus-visible:ring-0 p-0 h-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
              <div className="flex gap-2 items-center">
                <Select value={sortField} onValueChange={setSortField}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="created">Created Date</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                    <SelectItem value="status">Status</SelectItem>
                    <SelectItem value="accuracy">Accuracy</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  <SortAsc className={`w-4 h-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[15%]">ID</TableHead>
                  <TableHead className="w-[40%]">Question & Answer</TableHead>
                  <TableHead className="w-[20%]">Metadata</TableHead>
                  {showMetrics && <TableHead className="w-[15%]">Metrics</TableHead>}
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentItems.map((pair) => (
                  <TableRow key={pair.id}>
                    <TableCell className="font-mono text-xs">
                      {pair.id}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        <p className="font-medium">{pair.question}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2 hover:line-clamp-none">
                          {pair.answer}
                        </p>
                        {showTTS && (
                          <div className="mt-2 text-xs text-muted-foreground border-t pt-2">
                            <div className="flex items-center gap-1 font-medium mb-1">
                              <Volume2 className="w-3 h-3" />
                              TTS Pronunciation
                            </div>
                            {pair.tts}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        <div>
                          <Badge variant="outline" className="mr-1">
                            {pair.category}
                          </Badge>
                          <Badge variant="secondary">
                            {pair.subcategory}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <span className="font-medium">Intent:</span> {pair.intent}
                        </div>
                        {showDescription && (
                          <div className="text-xs text-muted-foreground">
                            <span className="font-medium">Description:</span>
                            <br />
                            {pair.description}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    {showMetrics && (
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
                    )}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`capitalize ${
                          pair.status === 'approved' ? 'bg-green-100 text-green-800' : 
                          pair.status === 'reviewing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {pair.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Q&A
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Tag className="w-4 h-4 mr-2" />
                            Edit Metadata
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Volume2 className="w-4 h-4 mr-2" />
                            Edit TTS
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Regenerate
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
          
          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredQAPairs.length)} of {filteredQAPairs.length} items
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Indicator */}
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