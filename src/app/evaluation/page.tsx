'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { Textarea } from '@/components/ui/textarea'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  SortAsc,
  Settings,
  History,
  ChevronDown,
  Eye,
  EyeOff,
  BarChart,
  RefreshCw,
  Edit,
  Trash2,
  PlayCircle
} from 'lucide-react'

export default function EvaluationPage() {
  const { processingStatus } = useStore()
  const [selectedQA, setSelectedQA] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showMetrics, setShowMetrics] = useState(true)
  const [sortField, setSortField] = useState('created')
  const [sortOrder, setSortOrder] = useState('desc')
  const [page, setPage] = useState(1)
  const [batchMode, setBatchMode] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const itemsPerPage = 10

  // Dummy evaluation data
  const evaluationData = [
    {
      id: '1',
      question: 'What is the return policy for damaged items?',
      answer: 'Damaged items can be returned within 30 days of purchase with original packaging. We provide a full refund or replacement based on availability.',
      automaticEval: {
        accuracy: 0.95,
        completeness: 0.88,
        relevance: 0.92,
        tone: 0.90,
        feedback: 'High-quality response with clear policy details',
      },
      manualEval: {
        score: 'excellent',
        feedback: 'Perfect response, covers all necessary information',
        reviewer: 'John Doe',
        timestamp: '2024-03-20T10:30:00Z'
      },
      status: 'approved',
      history: [
        {
          type: 'auto',
          timestamp: '2024-03-20T10:00:00Z',
          changes: 'Initial automatic evaluation',
          metrics: { accuracy: 0.95, completeness: 0.88 }
        },
        {
          type: 'manual',
          timestamp: '2024-03-20T10:30:00Z',
          changes: 'Manual review completed',
          reviewer: 'John Doe'
        }
      ]
    },
    {
      id: '2',
      question: 'How do I track my international shipment?',
      answer: 'You can track international shipments by logging into your account and visiting the order tracking page. Enter your tracking number to see real-time updates.',
      automaticEval: {
        accuracy: 0.89,
        completeness: 0.85,
        relevance: 0.90,
        feedback: 'Good response but could include more details about tracking methods',
      },
      manualEval: {
        score: 'needs_improvement',
        feedback: 'Should mention alternative tracking methods and expected delivery times',
        reviewer: 'Jane Smith',
      },
      status: 'reviewing',
    },
  ]

  const startIndex = (page - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = evaluationData.slice(startIndex, endIndex)
  const totalPages = Math.ceil(evaluationData.length / itemsPerPage)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.9) return 'bg-green-500'
    if (score >= 0.7) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const toggleItemSelection = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Q&A Evaluation</h1>
          <p className="text-muted-foreground mt-2">
            Evaluate and improve Q&A quality through automatic and manual review
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Evaluation Settings
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Evaluation Settings</DialogTitle>
                <DialogDescription>
                  Configure automatic and manual evaluation parameters
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Automatic Evaluation Model</Label>
                  <Select defaultValue="gpt-4">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5">GPT-3.5</SelectItem>
                      <SelectItem value="claude">Claude</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
            <div className="space-y-2">
                  <Label>Evaluation Metrics</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="accuracy" defaultChecked />
                      <Label htmlFor="accuracy">Accuracy</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="completeness" defaultChecked />
                      <Label htmlFor="completeness">Completeness</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="relevance" defaultChecked />
                      <Label htmlFor="relevance">Relevance</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="tone" defaultChecked />
                      <Label htmlFor="tone">Tone</Label>
                  </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setBatchMode(!batchMode)}
          >
            {batchMode ? 'Exit Batch Mode' : 'Batch Evaluate'}
          </Button>

          <Button variant="default" size="sm">
            <PlayCircle className="w-4 h-4 mr-2" />
            Start Evaluation
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-4">
        {/* Search and Filter Bar */}
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
              <div className="flex-1 flex gap-2 items-center">
                <div className="flex-1 flex gap-2 items-center bg-secondary rounded-lg px-3 py-1">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search in questions, answers, and feedback..."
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
                    <SelectItem value="created">Evaluation Date</SelectItem>
                    <SelectItem value="accuracy">Accuracy</SelectItem>
                    <SelectItem value="status">Status</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  <SortAsc className={`w-4 h-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
                </Button>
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Q&A List */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  {batchMode && (
                    <TableHead className="w-[40px]">
                      <input
                        type="checkbox"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedItems(currentItems.map(item => item.id))
                          } else {
                            setSelectedItems([])
                          }
                        }}
                      />
                    </TableHead>
                  )}
                  <TableHead className="w-[45%]">Question & Answer</TableHead>
                  {showMetrics && <TableHead className="w-[25%]">Evaluation Metrics</TableHead>}
                  <TableHead className="w-[20%]">Review Status</TableHead>
                  <TableHead className="w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentItems.map((item) => (
                  <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50">
                    {batchMode && (
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleItemSelection(item.id)}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      <div className="space-y-2">
                        <p className="font-medium">{item.question}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2 hover:line-clamp-none">
                          {item.answer}
                        </p>
                      </div>
                    </TableCell>
                    {showMetrics && (
                      <TableCell>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs w-20">Accuracy</span>
                            <Progress 
                              value={item.automaticEval.accuracy * 100} 
                              className={`h-2 flex-1 ${getScoreColor(item.automaticEval.accuracy)}`}
                            />
                            <span className="text-xs font-medium w-8">
                              {Math.round(item.automaticEval.accuracy * 100)}%
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs w-20">Completeness</span>
                            <Progress 
                              value={item.automaticEval.completeness * 100} 
                              className={`h-2 flex-1 ${getScoreColor(item.automaticEval.completeness)}`}
                            />
                            <span className="text-xs font-medium w-8">
                              {Math.round(item.automaticEval.completeness * 100)}%
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs w-20">Relevance</span>
                          <Progress
                              value={item.automaticEval.relevance * 100} 
                              className={`h-2 flex-1 ${getScoreColor(item.automaticEval.relevance)}`}
                            />
                            <span className="text-xs font-medium w-8">
                              {Math.round(item.automaticEval.relevance * 100)}%
                            </span>
                          </div>
                        </div>
                      </TableCell>
                    )}
                    <TableCell>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(item.status)}
                          <Badge
                            variant="outline"
                            className={`capitalize ${
                              item.status === 'approved' ? 'bg-green-100 text-green-800' : 
                              item.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {item.status}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last reviewed by {item.manualEval.reviewer}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedQA(item.id)}>
                            <BarChart className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Re-evaluate
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <History className="w-4 h-4 mr-2" />
                            View History
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Review
                          </DropdownMenuItem>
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
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, evaluationData.length)} of {evaluationData.length} items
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
      </div>

      {/* Evaluation Details Dialog */}
      <Dialog open={!!selectedQA} onOpenChange={() => setSelectedQA(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Evaluation Details</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <Label className="text-lg font-semibold">Question</Label>
                <p className="mt-2">{evaluationData[0]?.question}</p>
                        </div>
                        <div>
                <Label className="text-lg font-semibold">Answer</Label>
                <p className="mt-2">{evaluationData[0]?.answer}</p>
              </div>
            </div>
            <div className="space-y-4">
              <Tabs defaultValue="metrics">
                <TabsList className="w-full">
                  <TabsTrigger value="metrics" className="flex-1">Metrics</TabsTrigger>
                  <TabsTrigger value="feedback" className="flex-1">Feedback</TabsTrigger>
                  <TabsTrigger value="history" className="flex-1">History</TabsTrigger>
                </TabsList>
                <TabsContent value="metrics" className="space-y-4">
                  <div className="space-y-4">
                    {Object.entries(evaluationData[0]?.automaticEval || {}).map(([key, value]) => (
                      key !== 'feedback' && (
                        <div key={key} className="space-y-2">
                          <Label className="capitalize">{key}</Label>
                          <Progress
                            value={Number(value) * 100}
                            className={`h-2 ${getScoreColor(Number(value))}`}
                          />
                          <div className="text-sm text-muted-foreground">
                            Score: {Math.round(Number(value) * 100)}%
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="feedback">
                  <div className="space-y-4">
                    <div>
                      <Label>AI Feedback</Label>
                      <p className="mt-2 text-sm">{evaluationData[0]?.automaticEval.feedback}</p>
                    </div>
                    <div>
                      <Label>Manual Review</Label>
                      <Textarea
                        className="mt-2"
                        placeholder="Enter your feedback..."
                        defaultValue={evaluationData[0]?.manualEval.feedback}
                      />
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="history">
                  <div className="space-y-4">
                    {evaluationData[0]?.history?.map((event, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-lg border">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="capitalize">
                              {event.type}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {new Date(event.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-2 text-sm">{event.changes}</p>
                        </div>
                    </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Progress Indicator */}
      {processingStatus?.isProcessing && processingStatus?.stage && processingStatus?.progress && (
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